import React from "react";

export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white border rounded-lg p-4 flex flex-col">
      <div className="flex justify-between items-center text-gray-500 text-sm">
        {title}
        {icon}
      </div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
    </div>
  );
}
