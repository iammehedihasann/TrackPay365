import React, { useState } from "react";

const notificationsData = [
  {
    id: 1,
    message: "Payment overdue for John Smith",
    date: "2025-02-20",
    type: "Overdue",
  },
  {
    id: 2,
    message: "Installment received from Jane Doe",
    date: "2025-02-18",
    type: "Payment",
  },
  {
    id: 3,
    message: "New customer registered: Alex Rahman",
    date: "2025-02-15",
    type: "Registration",
  },
];

export default function Notifications() {
  const [notifications] = useState(notificationsData);

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Alerts</h2>
        <ul className="space-y-4">
          {notifications.map((n) => (
            <li
              key={n.id}
              className="flex justify-between items-center border-b pb-3"
            >
              <div>
                <span className="font-medium">{n.message}</span>
                <div className="text-xs text-gray-500 mt-1">{n.date}</div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  n.type === "Overdue"
                    ? "bg-red-100 text-red-700"
                    : n.type === "Payment"
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {n.type}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
