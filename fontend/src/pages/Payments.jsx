import React, { useState } from "react";

const paymentsData = [
  {
    id: 1,
    customer: "John Smith",
    amount: 5000,
    method: "bKash",
    date: "2025-02-14",
    status: "Confirmed",
  },
  {
    id: 2,
    customer: "Jane Doe",
    amount: 8000,
    method: "Cash",
    date: "2025-02-10",
    status: "Pending",
  },
];

export default function Payments() {
  const [payments, setPayments] = useState(paymentsData);

  // Example: Add payment functionality
  const addPayment = () => {
    // You can replace this with a modal/form
    const name = prompt("Customer name:");
    const amount = prompt("Amount:");
    if (name && amount) {
      setPayments([
        ...payments,
        {
          id: payments.length + 1,
          customer: name,
          amount: Number(amount),
          method: "Cash",
          date: new Date().toISOString().slice(0, 10),
          status: "Confirmed",
        },
      ]);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Payments</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
          onClick={addPayment}
        >
          + Add Payment
        </button>
      </div>
      <div className="bg-white rounded shadow p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="py-2 text-left">Customer</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Method</th>
              <th className="text-left">Date</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{p.customer}</td>
                <td>৳{p.amount}</td>
                <td>{p.method}</td>
                <td>{p.date}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      p.status === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
