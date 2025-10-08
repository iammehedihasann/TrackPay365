import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  Calendar,
  CreditCard,
  BarChart2,
  Bell,
  ShoppingCart,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={18} /> },
    { name: "Customers", path: "/customers", icon: <Users size={18} /> },
    {
      name: "Installments",
      path: "/installments",
      icon: <Calendar size={18} />,
    },
    { name: "Payments", path: "/payments", icon: <CreditCard size={18} /> },
    { name: "Reports", path: "/reports", icon: <BarChart2 size={18} /> },
    { name: "Notifications", path: "/notifications", icon: <Bell size={18} /> },
    { name: "Products", path: "/products", icon: <ShoppingCart size={18} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-64 bg-white border-r h-screen p-4 flex flex-col">
      <h1 className="text-lg font-semibold mb-6">TrackPay360</h1>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item, i) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={i}
              to={item.path}
              className={`flex items-center gap-3 text-sm p-2 rounded-md transition ${
                isActive
                  ? "bg-gray-900 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
