// import React, { useEffect, useState } from "react";
// import API from "../api";
// import CustomerForm from "../components/CustomerForm";

// export default function Customers() {
//   const [list, setList] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const load = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const r = await API.get("/customers");
//       setList(r.data || []);
//     } catch (err) {
//       setError("Failed to load customers.");
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     load();
//     // If you want to reload when CustomerForm adds a customer, pass load as a prop
//   }, []);

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Customers</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <CustomerForm onAdded={load} />
//         <div className="bg-white p-4 rounded shadow">
//           <h2 className="font-semibold mb-2">Customer List</h2>
//           {loading && <div className="text-blue-500">Loading...</div>}
//           {error && <div className="text-red-500">{error}</div>}
//           <ul>
//             {list.map((c) => (
//               <li key={c._id} className="py-2 border-b">
//                 {c.name} — {c.phone}
//               </li>
//             ))}
//             {!loading && list.length === 0 && (
//               <li className="text-gray-500">No customers found.</li>
//             )}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Customers() {
  const customer = {
    name: "John Smith",
    phone: "+880 1234 567890",
    email: "john.smith@email.com",
    address: "Dhaka, Bangladesh",
    id: "CUST-001234",
    registrationDate: "January 15, 2025",
    totalProducts: 3,
    outstandingAmount: "৳45,000",
    riskScore: "Medium",
  };

  const installments = [
    {
      product: "Smartphone",
      title: "Installment #3",
      amount: "৳5,000",
      dueDate: "Feb 15, 2025",
      paidDate: "Feb 14, 2025",
      status: "Paid",
    },
    {
      product: "Laptop",
      title: "Installment #2",
      amount: "৳15,000",
      dueDate: "Mar 1, 2025",
      status: "Due",
    },
    {
      product: "TV",
      title: "Installment #1",
      amount: "৳8,000",
      dueDate: "Feb 20, 2025",
      overdue: "5 days overdue",
      status: "Overdue",
    },
  ];

  const payments = [
    {
      date: "Feb 14, 2025",
      amount: "৳5,000",
      method: "bKash",
      status: "Confirmed",
    },
    {
      date: "Jan 15, 2025",
      amount: "৳10,000",
      method: "Cash",
      status: "Confirmed",
    },
    {
      date: "Dec 20, 2024",
      amount: "৳7,500",
      method: "Bank Transfer",
      status: "Confirmed",
    },
  ];

  const statusColors = {
    Paid: "bg-green-100 text-green-700",
    Due: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
  };

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{customer.name}</h2>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
            <span className="flex items-center gap-1">
              <Phone size={16} /> {customer.phone}
            </span>
            <span className="flex items-center gap-1">
              <Mail size={16} /> {customer.email}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={16} /> {customer.address}
            </span>
          </div>
        </div>
        <div className="flex gap-2 mt-2 md:mt-0">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm shadow hover:bg-blue-700 transition">
            📞 Call
          </button>
          <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md text-sm shadow hover:bg-blue-50 transition">
            ✉️ Message
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b mb-6 flex gap-6 text-sm overflow-x-auto">
        <button className="border-b-2 border-blue-600 pb-2 font-semibold text-blue-700">
          Overview
        </button>
        <button className="text-gray-600 hover:text-blue-700 pb-2 transition">
          Payment History
        </button>
        <button className="text-gray-600 hover:text-blue-700 pb-2 transition">
          Installment Schedule
        </button>
        <button className="text-gray-600 hover:text-blue-700 pb-2 transition">
          Risk Score
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Customer Info */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4 text-gray-800">
            Customer Information
          </h3>
          <div className="text-sm text-gray-700 space-y-3">
            <p>
              <span className="font-medium text-gray-600">Customer ID:</span>{" "}
              {customer.id}
            </p>
            <p>
              <span className="font-medium text-gray-600">
                Registration Date:
              </span>{" "}
              {customer.registrationDate}
            </p>
            <p>
              <span className="font-medium text-gray-600">Total Products:</span>{" "}
              {customer.totalProducts} Active
            </p>
            <p>
              <span className="font-medium text-gray-600">
                Outstanding Amount:
              </span>{" "}
              {customer.outstandingAmount}
            </p>
            <div className="mt-4">
              <span className="font-medium text-gray-600">Risk Score:</span>
              <div className="flex items-center gap-2 mt-2">
                <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-2 w-12 bg-yellow-400"></div>
                </div>
                <span className="text-sm font-semibold text-yellow-700">
                  {customer.riskScore}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Installment Timeline */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4 text-gray-800">
            Installment Timeline
          </h3>
          <div className="space-y-4">
            {installments.map((item, i) => (
              <div
                key={i}
                className="border rounded-lg p-4 flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 hover:bg-gray-100 transition"
              >
                <div>
                  <div className="font-medium text-gray-900">
                    {item.product}{" "}
                    <span className="text-gray-500">- {item.title}</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {item.amount} • Due: {item.dueDate}
                    {item.paidDate && <> • Paid: {item.paidDate}</>}
                    {item.overdue && (
                      <span className="ml-2 text-red-500 font-semibold">
                        {item.overdue}
                      </span>
                    )}
                  </div>
                </div>
                <span
                  className={`mt-2 md:mt-0 px-3 py-1 rounded-full text-xs font-semibold ${
                    statusColors[item.status]
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white border rounded-xl shadow-sm p-6 overflow-x-auto">
        <h3 className="font-semibold text-lg mb-4 text-gray-800">
          Payment History
        </h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="py-2 text-left">Date</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Method</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="py-2">{p.date}</td>
                <td>{p.amount}</td>
                <td>{p.method}</td>
                <td>
                  <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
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
