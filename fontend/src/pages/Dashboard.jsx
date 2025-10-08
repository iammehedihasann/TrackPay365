// import React, { useEffect, useState } from "react";
// import API from "../api";
// import KPICard from "../components/KPICard";
import Sidebar from "../components/Sidebar";
// import StateCard from "../components/StatCard";
// export default function Dashboard() {
//   const [summary, setSummary] = useState({
//     totalCustomers: 0,
//     totalInstallments: 0,
//     outstanding: 0,
//     pendingCount: 0,
//   });

//   useEffect(() => {
//     API.get("/reports/summary")
//       .then((r) => setSummary(r.data))
//       .catch(console.error);
//   }, []);

//   return (
//     <div className="flex w-full ">
//       <div>
//         {" "}
//         <Sidebar />
//       </div>
//       <div className="w-full">
//         <h1 className="text-2xl font-bold mb-4 ml-3">Dashboard</h1>
//         <div className="  grid grid-cols-1  md:grid-cols-4 gap-3 mb-6 ml-3">
//           <KPICard title="Customers" value={summary.totalCustomers} />
//           <KPICard
//             title="Installment Plans"
//             value={summary.totalInstallments}
//           />
//           <KPICard title="Outstanding (৳)" value={`৳ ${summary.outstanding}`} />
//           <KPICard title="Pending Installments" value={summary.pendingCount} />
//         </div>
//         <div>
//           <StateCard />
//         </div>
//         <div className="bg-white p-4 rounded shadow">
//           <h2 className="font-semibold mb-2">Quick actions</h2>
//           <p>
//             You can use customers, products and installments pages to manage
//             data.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import StatCard from "../components/StatCard";
import ChartPlaceholder from "../components/ChartPlaceholder";
import Table from "../components/Table";
import {
  Users,
  AlertTriangle,
  CheckCircle,
  CreditCard,
  BarChart2,
  TrendingUp,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex">
      <div className="flex flex-col gap-6 p-6 bg-gray-50 min-h-screen">
        <div>
          {/* Top Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <StatCard
              title="Total Customers"
              value="1,247"
              icon={<Users size={16} />}
            />
            <StatCard
              title="Total Outstanding"
              value="৳2.4M"
              icon={<CreditCard size={16} />}
            />
            <StatCard
              title="Overdue Amount"
              value="৳340K"
              icon={<AlertTriangle size={16} />}
            />
            <StatCard
              title="On-time Payments"
              value="87%"
              icon={<CheckCircle size={16} />}
            />
            <StatCard
              title="High-risk Customers"
              value="23"
              icon={<TrendingUp size={16} />}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:mt-5">
            <ChartPlaceholder title="Payments by Month" />
            <ChartPlaceholder title="Aging Buckets (0–7, 8–30, 31–90, 90+)" />
          </div>

          {/* Table */}
          <Table />
        </div>
      </div>
    </div>
  );
}
