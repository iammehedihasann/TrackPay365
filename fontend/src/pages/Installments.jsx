// import React, { useEffect, useState } from "react";
// import API from "../api";
// import InstallmentForm from "../components/InstallmentForm";

// export default function Installments() {
//   const [plans, setPlans] = useState([]);
//   const [error, setError] = useState("");

//   const load = async () => {
//     setError("");
//     try {
//       const r = await API.get("/installments");
//       setPlans(Array.isArray(r.data) ? r.data : []);
//     } catch (err) {
//       setError("Failed to load installment plans.");
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const handlePay = async (id) => {
//     const amount = prompt("Amount to pay (numeric)");
//     if (!amount) return;
//     try {
//       await API.post(`/installments/${id}/pay`, {
//         amount: Number(amount),
//         method: "cash",
//       });
//       alert("Payment recorded");
//       load();
//     } catch (err) {
//       alert("Failed to record payment.");
//     }
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Installments</h1>
//       <InstallmentForm onCreated={load} />
//       <div className="mt-6 bg-white p-4 rounded shadow">
//         <h2 className="font-semibold mb-2">All Installment Plans</h2>
//         {error && <div className="text-red-500 mb-2">{error}</div>}
//         <div className="space-y-3">
//           {plans.map((p) => (
//             <div key={p._id} className="border rounded p-3">
//               <div className="flex justify-between">
//                 <div>
//                   <div className="font-semibold">
//                     {p.customer?.name} — {p.product?.name}
//                   </div>
//                   <div className="text-sm text-gray-500">
//                     Total: ৳{p.totalAmount} — Months: {p.months}
//                   </div>
//                 </div>
//                 <div>
//                   <button
//                     className="bg-blue-600 text-white px-3 py-1 rounded"
//                     onClick={() => handlePay(p._id)}
//                   >
//                     Record Payment
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-2 grid grid-cols-6 gap-2">
//                 {(p.payments || []).map((pm, idx) => (
//                   <div
//                     key={`${p._id}-${pm.monthIndex}-${idx}`}
//                     className={`p-2 rounded text-sm ${
//                       pm.status === "Paid"
//                         ? "bg-green-50 text-green-700"
//                         : pm.status === "Partial"
//                         ? "bg-yellow-50 text-yellow-700"
//                         : "bg-red-50 text-red-700"
//                     }`}
//                   >
//                     <div>Month {pm.monthIndex}</div>
//                     <div className="text-xs">Due: ৳{pm.amountDue}</div>
//                     <div className="text-xs">Paid: ৳{pm.amountPaid}</div>
//                     <div className="text-xs">{pm.status}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import {
  Plus,
  Download,
  SlidersHorizontal,
  MoreHorizontal,
} from "lucide-react";

export default function Installments() {
  const data = [
    {
      name: "Rashid Ahmed",
      phone: "+880 1712-345678",
      product: "iPhone 15 Pro",
      dueDate: "Jan 15, 2025",
      amount: "৳12,500",
      status: "Overdue",
      overdueDays: "5 days",
    },
    {
      name: "Fatima Khan",
      phone: "+880 1812-987654",
      product: "Samsung Galaxy S24",
      dueDate: "Jan 20, 2025",
      amount: "৳8,750",
      status: "On-time",
      overdueDays: "-",
    },
    {
      name: "Karim Hassan",
      phone: "+880 1912-456789",
      product: "MacBook Air M2",
      dueDate: "Jan 10, 2025",
      amount: "৳25,000",
      status: "Overdue",
      overdueDays: "10 days",
    },
    {
      name: "Nasir Rahman",
      phone: "+880 1612-789012",
      product: "LG Refrigerator",
      dueDate: "Jan 25, 2025",
      amount: "৳15,500",
      status: "Late",
      overdueDays: "2 days",
    },
    {
      name: "Salma Begum",
      phone: "+880 1512-345678",
      product: `Sony LED TV 55"`,
      dueDate: "Feb 01, 2025",
      amount: "৳18,000",
      status: "Upcoming",
      overdueDays: "-",
    },
  ];

  const statusStyles = {
    Overdue: "bg-red-100 text-red-700",
    "On-time": "bg-green-100 text-green-700",
    Late: "bg-yellow-100 text-yellow-700",
    Upcoming: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold">Installments</h2>
          <p className="text-sm text-gray-500">
            Manage and track all customer installments
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-md text-sm hover:bg-gray-800">
          <Plus size={16} /> Add Installment
        </button>
      </div>

      {/* Summary */}
      <div className="bg-white border rounded-md p-3 flex justify-between items-center mb-4 text-sm">
        <div className="flex items-center gap-4">
          <span>
            🔴 Overdue count: <b>24</b>
          </span>
          <span>
            💰 Total Due: <b>৳2,45,750</b>
          </span>
        </div>
        <div className="flex gap-2">
          <button className="border rounded-md px-3 py-1 text-sm flex items-center gap-1">
            <Download size={14} /> Export
          </button>
          <button className="border rounded-md px-3 py-1 text-sm flex items-center gap-1">
            <SlidersHorizontal size={14} /> More Filters
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        <select className="border rounded-md text-sm px-3 py-1">
          <option>All Products</option>
        </select>
        <select className="border rounded-md text-sm px-3 py-1">
          <option>Due Date Range</option>
        </select>
        <select className="border rounded-md text-sm px-3 py-1">
          <option>Status</option>
        </select>
        <button className="text-sm text-gray-600 underline ml-2">
          Reset all filters
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50 text-gray-600">
            <tr>
              <th className="py-2 px-3 text-left">Customer</th>
              <th className="py-2 px-3 text-left">Product</th>
              <th className="py-2 px-3 text-left">Due Date</th>
              <th className="py-2 px-3 text-left">Amount</th>
              <th className="py-2 px-3 text-left">Status</th>
              <th className="py-2 px-3 text-left">Days Overdue</th>
              <th className="py-2 px-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="py-2 px-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200" />
                    <div>
                      <div className="font-medium">{row.name}</div>
                      <div className="text-gray-500 text-xs">{row.phone}</div>
                    </div>
                  </div>
                </td>
                <td className="px-3">{row.product}</td>
                <td className="px-3">{row.dueDate}</td>
                <td className="px-3">{row.amount}</td>
                <td className="px-3">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      statusStyles[row.status]
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-3">{row.overdueDays}</td>
                <td className="px-3">
                  <div className="flex gap-2">
                    <button className="bg-gray-900 text-white text-xs px-2 py-1 rounded-md hover:bg-gray-800">
                      Record Payment
                    </button>
                    <button className="border text-xs px-2 py-1 rounded-md">
                      {row.status === "On-time"
                        ? "View Details"
                        : "Send Reminder"}
                    </button>
                    <button className="text-gray-500">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="flex justify-between items-center text-sm text-gray-600 p-3">
          <span>Showing 1 to 5 of 47 installments</span>
          <div className="flex items-center gap-2">
            <button className="px-2 py-1 border rounded-md bg-gray-900 text-white">
              1
            </button>
            <button className="px-2 py-1 border rounded-md">2</button>
            <button className="px-2 py-1 border rounded-md">3</button>
            <span>...</span>
            <button className="px-2 py-1 border rounded-md">10</button>
            <select className="border rounded-md text-sm px-2 py-1 ml-2">
              <option>Show 5</option>
              <option>Show 10</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
