const {
  createInstallmentPlan,
  applyPayment,
} = require("../services/installmentService");
const Installment = require("../models/Installment");

exports.createPlan = async (req, res) => {
  try {
    const {
      customerId,
      productId,
      totalAmount,
      downPayment,
      months,
      startDate,
    } = req.body;
    const inst = await createInstallmentPlan({
      customerId,
      productId,
      totalAmount,
      downPayment,
      months,
      startDate,
    });
    res.status(201).json(inst);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listPlans = async (req, res) => {
  try {
    const plans = await Installment.find()
      .populate("customer")
      .populate("product")
      .sort({ createdAt: -1 });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.pay = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, method, referenceNo } = req.body;
    // get installment doc to know customer
    const inst = await Installment.findById(id);
    if (!inst)
      return res.status(404).json({ message: "Installment not found" });
    const result = await applyPayment(id, inst.customer, Number(amount), {
      method,
      referenceNo,
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
