import React from "react";
import LadgerSummary from "../components/ledger/LedgerSummary";
import LadgerTable from "../components/ledger/LedgerTable";
import { BookOpen, Download, Share2 } from "lucide-react";

const Ladger = () => {
  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Top Banner / Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">
                  Financial Records
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 text-center md:text-left">
                লেজার ফান্ড <span className="text-emerald-600">হিসাব</span>
              </h2>
              <p className="text-slate-500 mt-2 text-center md:text-left">
                ফান্ডের সকল জমা ও খরচের বিস্তারিত বিবরণ এখানে দেখুন।
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-center gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all active:scale-95">
                <Share2 className="w-4 h-4" />
                শেয়ার
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all active:scale-95">
                <Download className="w-4 h-4" />
                রিপোর্ট ডাউনলোড
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 -mt-10">
        {/* Summary Card - Highlighted */}
        <div className="mb-10">
          <LadgerSummary />
        </div>

        {/* Transactions Table Container */}
        <div className="bg-white rounded-[2.5rem] p-2 md:p-8 shadow-sm border border-slate-100">
          <div className="p-4 md:p-0">
            <LadgerTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ladger;
