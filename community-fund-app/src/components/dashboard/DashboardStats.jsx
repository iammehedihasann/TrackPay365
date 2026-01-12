import React, { useContext } from "react";
import { FundContext } from "../../context/FundContext";
import { getTotalCollected } from "../../utils/calculation";
import { Wallet, Users, Zap, TrendingUp, ArrowUpRight } from "lucide-react";

const DashboardStats = () => {
  const { members, contributions } = useContext(FundContext);

  // ক্যালকুলেশন
  const totalCollected = getTotalCollected(contributions || []);
  const activeMembers = members?.length || 0;
  const weeklyTarget = activeMembers * 100; // ধরলাম প্রতি মেম্বার ১০০ টাকা
  const collectionRate =
    totalCollected > 0
      ? ((totalCollected / (weeklyTarget * 4)) * 100).toFixed(1)
      : 0;

  const stats = [
    {
      title: "মোট সংগৃহীত",
      value: `৳${totalCollected.toLocaleString("bn-BD")}`,
      icon: <Wallet className="w-6 h-6 text-emerald-600" />,
      bgColor: "bg-emerald-50",
      trend: "+১২%",
      trendColor: "text-emerald-600",
    },
    {
      title: "সক্রিয় সদস্য",
      value: `${activeMembers} জন`,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      bgColor: "bg-blue-50",
      trend: "সক্রিয়",
      trendColor: "text-blue-600",
    },
    {
      title: "সাপ্তাহিক লক্ষ্য",
      value: `৳${weeklyTarget.toLocaleString("bn-BD")}`,
      icon: <TargetIcon className="w-6 h-6 text-amber-600" />,
      bgColor: "bg-amber-50",
      trend: "টার্গেট",
      trendColor: "text-amber-600",
    },
    {
      title: "আদায় হার",
      value: `${collectionRate}%`,
      icon: <ActivityIcon className="w-6 h-6 text-purple-600" />,
      bgColor: "bg-purple-50",
      trend: "অক্টোবর",
      trendColor: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="relative group p-6 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-50 transition-all duration-300 overflow-hidden"
        >
          {/* Background Decoration */}
          <div
            className={`absolute -right-4 -top-4 w-16 h-16 ${stat.bgColor} rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 scale-150`}
          ></div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div
                className={`p-3 rounded-2xl ${stat.bgColor} transition-transform group-hover:scale-110`}
              >
                {stat.icon}
              </div>
              <span
                className={`text-[10px] font-black px-2 py-1 rounded-lg bg-white border border-slate-100 shadow-sm ${stat.trendColor}`}
              >
                {stat.trend}
              </span>
            </div>

            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {stat.title}
            </p>
            <h3 className="text-2xl font-black text-slate-900 mt-1 tracking-tight">
              {stat.value}
            </h3>

            <div className="mt-4 flex items-center gap-1 text-[10px] text-slate-400 font-medium">
              <ArrowUpRight className="w-3 h-3 text-emerald-500" />
              <span>গত মাসের তুলনায় বৃদ্ধি</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ছোট হেল্পার আইকন কম্পোনেন্ট
const TargetIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2"
    />
  </svg>
);

const ActivityIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
    />
  </svg>
);

export default DashboardStats;
