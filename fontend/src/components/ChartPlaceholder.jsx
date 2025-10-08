import React from "react";

export default function ChartPlaceholder({ title }) {
  return (
    <div className="bg-white border rounded-lg p-4 flex flex-col">
      <h3 className="text-sm font-semibold mb-2">{title}</h3>
      <div className="flex-grow flex items-center justify-center text-gray-400 text-sm border border-dashed rounded-md h-48">
        Chart Placeholder
      </div>
    </div>
  );
}
