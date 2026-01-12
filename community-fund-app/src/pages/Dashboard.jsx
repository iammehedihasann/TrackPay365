import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import DashboardStats from "../components/dashboard/DashboardStats";
import Defaulters from "../components/dashboard/Defaulters";

const Dashboard = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (!user) return <p className="text-center mt-6">Please login</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              ড্যাশবোর্ড
            </h1>
            <p className="text-gray-500 mt-1">
              স্বাগতম, আপনার আজকের কাজের সারাংশ এখানে দেখুন।
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
              রিপোর্ট ডাউনলোড
            </button>
            <button className="px-4 py-2 bg-emerald-600 rounded-lg text-sm font-medium text-white hover:bg-emerald-700 transition shadow-sm">
              নতুন এন্ট্রি
            </button>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Stats Section - Taking up more space */}
          <div className="xl:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <DashboardStats />
            </div>

            {/* You can add a chart or another section here later */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-64 flex items-center justify-center text-gray-400 italic">
              অ্যাক্টিভিটি গ্রাফ (Placeholder)
            </div>
          </div>

          {/* Sidebar/Defaulters Section */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-gray-50 bg-gray-50/50">
                <h3 className="font-semibold text-gray-800">
                  বকেয়া তালিকা (Defaulters)
                </h3>
              </div>
              <div className="p-5">
                <Defaulters />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
