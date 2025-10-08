import React from "react";

export default function Reports() {
  // Example summary data
  const summary = {
    totalCustomers: 120,
    totalInstallments: 350,
    overdueInstallments: 15,
    totalPayments: "৳2,50,000",
  };

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded shadow p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">
            {summary.totalCustomers}
          </div>
          <div className="text-gray-600 mt-2">Customers</div>
        </div>
        <div className="bg-white rounded shadow p-6 text-center">
          <div className="text-3xl font-bold text-green-600">
            {summary.totalInstallments}
          </div>
          <div className="text-gray-600 mt-2">Installments</div>
        </div>
        <div className="bg-white rounded shadow p-6 text-center">
          <div className="text-3xl font-bold text-red-600">
            {summary.overdueInstallments}
          </div>
          <div className="text-gray-600 mt-2">Overdue</div>
        </div>
        <div className="bg-white rounded shadow p-6 text-center">
          <div className="text-3xl font-bold text-yellow-600">
            {summary.totalPayments}
          </div>
          <div className="text-gray-600 mt-2">Total Payments</div>
        </div>
      </div>
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <ul className="space-y-2 text-gray-700">
          <li>
            Customer <span className="font-semibold">John Smith</span> paid
            ৳5,000 on Feb 14, 2025.
          </li>
          <li>
            Installment for <span className="font-semibold">Laptop</span> is
            overdue by 5 days.
          </li>
          <li>
            New customer <span className="font-semibold">Jane Doe</span>{" "}
            registered.
          </li>
        </ul>
      </div>
    </div>
  );
}
