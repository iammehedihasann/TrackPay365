const mongoose = require("mongoose");
const paymentSchema = new mongoose.Schema({
  installment: { type: mongoose.Schema.Types.ObjectId, ref: "Installment" },
  saleRef: String,
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  amount: Number,
  paymentDate: { type: Date, default: Date.now },
  method: String,
  referenceNo: String,
});
module.exports = mongoose.model("Payment", paymentSchema);
