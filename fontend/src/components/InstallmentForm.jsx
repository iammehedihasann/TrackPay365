import React, { useEffect, useState } from "react";
import API from "../api";

export default function InstallmentForm({ onCreated }) {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    customerId: "",
    productId: "",
    totalAmount: "",
    downPayment: 0,
    months: 1,
    startDate: "",
  });

  useEffect(() => {
    API.get("/customers").then((r) => setCustomers(r.data));
    API.get("/products").then((r) => setProducts(r.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/installments", {
        customerId: form.customerId,
        productId: form.productId,
        totalAmount: Number(form.totalAmount),
        downPayment: Number(form.downPayment),
        months: Number(form.months),
        startDate: form.startDate || new Date(),
      });
      alert("Installment plan created");
      if (onCreated) onCreated();
    } catch (err) {
      alert("Error");
      console.error(err);
    }
  };

  return (
    <form
      className="space-y-3 bg-white p-4 rounded shadow max-w-2xl"
      onSubmit={submit}
    >
      <div className="grid grid-cols-2 gap-3">
        <select
          value={form.customerId}
          onChange={(e) => setForm({ ...form, customerId: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name} ({c.phone})
            </option>
          ))}
        </select>

        <select
          value={form.productId}
          onChange={(e) => setForm({ ...form, productId: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} — ৳{p.price}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <input
          type="number"
          placeholder="Total Amount"
          value={form.totalAmount}
          onChange={(e) => setForm({ ...form, totalAmount: e.target.value })}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          placeholder="Down Payment"
          value={form.downPayment}
          onChange={(e) => setForm({ ...form, downPayment: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Months"
          value={form.months}
          onChange={(e) => setForm({ ...form, months: e.target.value })}
          className="border p-2 rounded"
          min="1"
          required
        />
      </div>

      <div>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          className="border p-2 rounded"
        />
      </div>

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Create Installment
      </button>
    </form>
  );
}
