import React, { useState } from "react";
import API from "../api";
export default function ProductForm({ onAdded }) {
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/products", {
        name: form.name,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      setForm({ name: "", price: "", stock: "" });
      if (onAdded) onAdded();
      alert("Product added");
    } catch (err) {
      alert("Error");
      console.error(err);
    }
  };
  return (
    <form className="space-y-3 max-w-md" onSubmit={submit}>
      <input
        required
        name="name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Product name"
        className="w-full p-2 border rounded"
      />
      <input
        required
        name="price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        placeholder="Price"
        className="w-full p-2 border rounded"
      />
      <input
        name="stock"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
        placeholder="Stock"
        className="w-full p-2 border rounded"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Product
      </button>
    </form>
  );
}
