const Installment = require("../models/Installment");
const Payment = require("../models/Payment");
const mongoose = require("mongoose");

/**
 * Generate a monthly payment schedule and save Installment document.
 * - startDate: Date string or Date
 */
async function createInstallmentPlan({
  customerId,
  productId,
  totalAmount,
  downPayment = 0,
  months = 1,
  startDate,
}) {
  const principal = Number((totalAmount - (downPayment || 0)).toFixed(2));
  const monthly = Number((principal / months).toFixed(2));
  // adjust last installment to include remainder
  const payments = [];
  const start = new Date(startDate || new Date());
  let running = 0;
  for (let i = 0; i < months; i++) {
    const due = new Date(start);
    due.setMonth(start.getMonth() + i);
    let amt = monthly;
    running += monthly;
    payments.push({
      monthIndex: i + 1,
      dueDate: due,
      amountDue: amt,
      amountPaid: 0,
      status: "Pending",
    });
  }
  // fix remainder
  const diff = Number((principal - running).toFixed(2));
  if (Math.abs(diff) >= 0.01) {
    payments[payments.length - 1].amountDue = Number(
      (payments[payments.length - 1].amountDue + diff).toFixed(2)
    );
  }

  const inst = new Installment({
    customer: customerId,
    product: productId,
    totalAmount,
    downPayment,
    months,
    monthlyAmount: monthly,
    startDate: start,
    payments,
  });
  await inst.save();
  return inst;
}

/**
 * Apply a payment to oldest pending installments for an installment plan.
 * Uses transaction-like behavior (with mongoose session).
 */
async function applyPayment(
  installmentId,
  customerId,
  amount,
  { paymentDate = new Date(), method = "cash", referenceNo = null } = {}
) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const inst = await Installment.findById(installmentId).session(session);
    if (!inst) throw new Error("Installment not found");

    let remaining = Number(amount);
    for (let pay of inst.payments) {
      if (remaining <= 0) break;
      const need = Number((pay.amountDue - pay.amountPaid).toFixed(2));
      if (need <= 0) continue;
      const apply = Math.min(need, remaining);
      pay.amountPaid = Number((pay.amountPaid + apply).toFixed(2));
      pay.paidDate = new Date(paymentDate);
      pay.status = pay.amountPaid >= pay.amountDue - 0.001 ? "Paid" : "Partial";
      remaining = Number((remaining - apply).toFixed(2));
      // create payment record for this partial allocation
      await Payment.create(
        [
          {
            installment: inst._id,
            customer: customerId,
            amount: apply,
            paymentDate,
            method,
            referenceNo,
          },
        ],
        { session }
      );
    }

    // update overall status
    const allPaid = inst.payments.every(
      (p) => p.amountPaid >= p.amountDue - 0.001
    );
    inst.status = allPaid ? "Closed" : "Active";
    await inst.save({ session });
    await session.commitTransaction();
    session.endSession();
    return { applied: Number(amount) - remaining, leftover: remaining };
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
}

module.exports = { createInstallmentPlan, applyPayment };
