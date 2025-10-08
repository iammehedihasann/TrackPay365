require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");
const Customer = require("../models/Customer");
const Product = require("../models/Product");
const { createInstallmentPlan } = require("../services/installmentService");

async function seed() {
  await connectDB();
  await User.deleteMany({});
  await Customer.deleteMany({});
  await Product.deleteMany({});

  const admin = new User({
    name: "Admin",
    email: "admin@example.com",
    password: "admin123",
    role: "Admin",
  });
  await admin.save();
  const agent = new User({
    name: "Agent",
    email: "agent@example.com",
    password: "agent123",
    role: "Agent",
  });
  await agent.save();

  const c1 = new Customer({
    name: "Rafi",
    phone: "01710000001",
    address: "Dhaka",
  });
  await c1.save();
  const c2 = new Customer({
    name: "Safi",
    phone: "01710000002",
    address: "Chattogram",
  });
  await c2.save();

  const p1 = new Product({ name: 'Samsung TV 43"', price: 45000, stock: 10 });
  await p1.save();
  const p2 = new Product({
    name: "Walton Fridge 200L",
    price: 35000,
    stock: 5,
  });
  await p2.save();

  await createInstallmentPlan({
    customerId: c1._id,
    productId: p1._id,
    totalAmount: 45000,
    downPayment: 5000,
    months: 6,
    startDate: new Date(),
  });
  await createInstallmentPlan({
    customerId: c2._id,
    productId: p2._id,
    totalAmount: 35000,
    downPayment: 3000,
    months: 5,
    startDate: new Date(),
  });

  console.log("Seed done");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
