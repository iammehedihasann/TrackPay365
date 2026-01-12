import { useContext } from "react";
import { FundContext } from "../context/FundContext";
import {
  PieChart,
  TrendingUp,
  Users,
  AlertTriangle,
  Medal,
  ArrowUpRight,
  Target,
  Activity,
} from "lucide-react";

const Analytics = () => {
  const { members, contributions } = useContext(FundContext);

  const safeContributions = contributions || [];
  const safeMembers = members || [];

  const totalFund = safeContributions.reduce((a, b) => a + b.amount, 0);

  const contributionsByMember = safeMembers.map((m) => {
    const total = safeContributions
      .filter((c) => c.memberId === m.id)
      .reduce((a, b) => a + b.amount, 0);
    return { name: m.name, total };
  });

  const topContributors = [...contributionsByMember]
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  const defaulters = contributionsByMember.filter((c) => c.total === 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-10 text-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Top Navigation / Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <Activity className="text-emerald-500 w-8 h-8" />
              Insight{" "}
              <span className="text-slate-400 font-light">Dashboard</span>
            </h1>
            <p className="text-slate-500 font-medium text-sm">
              রিয়েল-টাইম ফান্ড অ্যানালিটিক্স এবং মেম্বার রিপোর্ট
            </p>
          </div>
          <div className="flex gap-2">
            <button className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:bg-slate-50 transition-all">
              Export PDF
            </button>
            <button className="bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all">
              Refresh Data
            </button>
          </div>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Total Fund Card (Main Hero) */}
          <div className="md:col-span-2 lg:col-span-2 bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden flex flex-col justify-between shadow-2xl shadow-slate-200">
            <div className="absolute top-0 right-0 p-10 opacity-20 group">
              <Target className="w-32 h-32 text-emerald-400 animate-pulse" />
            </div>
            <div className="relative z-10">
              <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/30">
                Current Balance
              </span>
              <h2 className="text-5xl md:text-6xl font-black mt-4 tracking-tighter">
                ৳{totalFund.toLocaleString("bn-BD")}
              </h2>
            </div>
            <div className="relative z-10 mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {safeMembers.slice(0, 4).map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px] font-bold"
                  >
                    M
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-xs font-medium">
                সহ মোট {safeMembers.length} জন সক্রিয় সদস্য
              </p>
            </div>
          </div>

          {/* Statistics Micro-cards */}
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-50 w-10 h-10 rounded-2xl flex items-center justify-center mb-4">
                <Users className="text-blue-500 w-5 h-5" />
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Total Members
              </p>
              <h3 className="text-2xl font-black text-slate-800">
                {safeMembers.length}
              </h3>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-50 w-10 h-10 rounded-2xl flex items-center justify-center mb-4">
                <TrendingUp className="text-amber-500 w-5 h-5" />
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Growth Rate
              </p>
              <h3 className="text-2xl font-black text-slate-800">+12.5%</h3>
            </div>
          </div>

          {/* Right Column: Top Contributors */}
          <div className="md:col-span-3 lg:col-span-1 bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
            <h3 className="font-black text-slate-800 text-lg mb-6 flex items-center gap-2">
              <Medal className="text-emerald-500 w-5 h-5" />
              Top Stars
            </h3>
            <div className="space-y-6">
              {topContributors.map((t, i) => (
                <div key={t.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-300 font-black text-sm italic">
                      0{i + 1}
                    </span>
                    <p className="font-bold text-slate-700 text-sm">{t.name}</p>
                  </div>
                  <p className="text-emerald-600 font-black text-sm">
                    ৳{t.total}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Defaulters & Full Width Footer Stats */}
          <div className="md:col-span-3 lg:col-span-4 bg-red-50/50 rounded-[2.5rem] p-8 border border-red-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 text-white p-3 rounded-2xl shadow-lg shadow-red-200">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-slate-800">
                  অনিয়মিত সদস্য তালিকা
                </h4>
                <p className="text-slate-500 text-xs font-medium uppercase">
                  অবিলম্বে তাদের সাথে যোগাযোগ করুন
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {defaulters.length > 0 ? (
                defaulters.map((d) => (
                  <span
                    key={d.name}
                    className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-red-500 shadow-sm border border-red-100 italic"
                  >
                    @{d.name}
                  </span>
                ))
              ) : (
                <span className="text-emerald-600 font-bold">
                  সবাই নিয়মিত পেমেন্ট করছেন! 🌟
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
