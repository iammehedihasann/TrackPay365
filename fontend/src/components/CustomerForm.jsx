import React, { useState } from "react";
import API from "../api";

export default function CustomerForm({ onAdded }) {
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/customers", form);
      setForm({ name: "", phone: "", address: "" });
      if (onAdded) onAdded();
      alert("Customer added");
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
        placeholder="Name"
        className="w-full p-2 border rounded"
      />
      <input
        required
        name="phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="Phone"
        className="w-full p-2 border rounded"
      />
      <input
        name="address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        placeholder="Address"
        className="w-full p-2 border rounded"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Customer
      </button>
    </form>
  );
}
