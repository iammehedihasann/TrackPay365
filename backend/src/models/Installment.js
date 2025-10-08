const mongoose = require("mongoose");

const paymentSubSchema = new mongoose.Schema({
  monthIndex: Number, // 1..N
  dueDate: Date,
  amountDue: Number,
  amountPaid: { type: Number, default: 0 },
  paidDate: Date,
  status: {
    type: String,
    enum: ["Pending", "Partial", "Paid", "Overdue"],
    default: "Pending",
  },
});

const installmentSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  totalAmount: Number,
  downPayment: { type: Number, default: 0 },
  months: Number,
  monthlyAmount: Number,
  startDate: Date,
  status: {
    type: String,
    enum: ["Active", "Closed", "Defaulted"],
    default: "Active",
  },
  payments: [paymentSubSchema],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Installment", installmentSchema);
