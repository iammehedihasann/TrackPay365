import React from "react";
import { Bell, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b px-6 py-3 flex justify-between items-center">
      <h2 className="text-lg font-semibold">Dashboard</h2>
      <div className="flex items-center gap-4">
        <Bell className="text-gray-600" />
        <UserCircle className="text-gray-600" size={28} />
      </div>
    </header>
  );
}
