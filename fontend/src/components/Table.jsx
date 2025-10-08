import React from "react";

export default function Table() {
  const data = [
    {
      name: "Ahmed Rahman",
      product: "Smartphone",
      due: "৳5,500",
      date: "2025-01-15",
      overdue: 12,
      status: "Overdue",
    },
    {
      name: "Fatima Khan",
      product: "Laptop",
      due: "৳8,200",
      date: "2025-01-20",
      overdue: 7,
      status: "Late",
    },
    {
      name: "Mohammad Ali",
      product: "Refrigerator",
      due: "৳12,000",
      date: "2025-01-25",
      overdue: 2,
      status: "On-time",
    },
  ];

  const statusColors = {
    Overdue: "bg-red-100 text-red-700",
    Late: "bg-yellow-100 text-yellow-700",
    "On-time": "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white border rounded-lg p-4 mt-10">
      <h3 className="text-sm font-semibold mb-2">Overdue Payments</h3>
      <table className="w-full text-sm border-t">
        <thead className="text-gray-500 text-left border-b">
          <tr>
            <th className="py-2">Customer Name</th>
            <th>Product</th>
            <th>Due Date</th>
            <th>Due Amount</th>
            <th>Days Overdue</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b">
              <td className="py-2">{row.name}</td>
              <td>{row.product}</td>
              <td>{row.date}</td>
              <td>{row.due}</td>
              <td>{row.overdue}</td>
              <td>
                <span
                  className={`px-3 py-1 rounded-md text-xs font-medium ${
                    statusColors[row.status]
                  }`}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
