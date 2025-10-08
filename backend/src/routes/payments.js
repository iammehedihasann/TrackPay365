const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

router.get("/", async (req, res) => {
  try {
    const list = await Payment.find()
      .populate("customer")
      .sort({ paymentDate: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
