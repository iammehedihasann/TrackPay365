const express = require("express");
const router = express.Router();
const Installment = require("../models/Installment");
const Customer = require("../models/Customer");
const mongoose = require("mongoose");

// Overdue list
router.get("/overdue", async (req, res) => {
  try {
    const today = new Date();
    const plans = await Installment.find({
      "payments.amountPaid": { $lt: 999999 },
    })
      .populate("customer")
      .populate("product");

    // compute overdue payments
    const overdue = [];
    for (const p of plans) {
      for (const pay of p.payments) {
        if (pay.amountPaid < pay.amountDue && new Date(pay.dueDate) < today) {
          overdue.push({
            installmentId: p._id,
            customer: p.customer,
            product: p.product,
            monthIndex: pay.monthIndex,
            dueDate: pay.dueDate,
            amountDue: pay.amountDue,
            amountPaid: pay.amountPaid,
            daysOverdue: Math.floor(
              (today - new Date(pay.dueDate)) / (1000 * 60 * 60 * 24)
            ),
          });
        }
      }
    }
    overdue.sort((a, b) => b.daysOverdue - a.daysOverdue);
    res.json(overdue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const totalCustomers = await Customer.countDocuments();
    const totalInstallments = await Installment.countDocuments();
    // outstanding amount compute simple
    const plans = await Installment.find();
    let outstanding = 0;
    let pendingCount = 0;
    for (const p of plans) {
      for (const pay of p.payments) {
        outstanding += pay.amountDue - pay.amountPaid;
        if (pay.amountPaid < pay.amountDue) pendingCount++;
      }
    }
    res.json({
      totalCustomers,
      totalInstallments,
      outstanding: Number(outstanding.toFixed(2)),
      pendingCount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
