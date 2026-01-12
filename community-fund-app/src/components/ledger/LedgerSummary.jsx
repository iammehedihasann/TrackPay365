import { useContext } from "react";
import { FundContext } from "../../context/FundContext";
import { getTotalCollected } from "../../utils/calculation";
import { Wallet, TrendingUp, ArrowUpCircle } from "lucide-react";

const LadgerSummary = () => {
  const { contributions } = useContext(FundContext);

  // মোট জমার হিসাব
  const total = getTotalCollected(contributions || []);

  return (
    <div className="max-w-6xl mx-auto px-4 mt-8 mb-6">
      {/* মেইন সামারি কার্ড */}
      <div className="relative overflow-hidden bg-linear-to-br from-emerald-600 to-teal-700 rounded-[2.5rem] p-8 shadow-2xl shadow-emerald-200/50">
        {/* ব্যাকগ্রাউন্ড ডেকোরেশন */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* টেক্সট অংশ */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
                <Wallet className="text-white w-5 h-5" />
              </div>
              <span className="text-emerald-50 font-bold uppercase tracking-widest text-xs">
                সর্বমোট ফান্ডের ব্যালেন্স
              </span>
            </div>

            <h3 className="text-4xl md:text-5xl font-black text-white flex items-baseline gap-2">
              <span className="text-2xl font-medium opacity-80">৳</span>
              {total.toLocaleString("bn-BD")}
              <span className="text-lg font-medium opacity-70">/-</span>
            </h3>

            <p className="text-emerald-100/70 text-sm mt-3 flex items-center justify-center md:justify-start gap-1">
              <TrendingUp className="w-4 h-4" />
              গত সপ্তাহ থেকে ৫% বৃদ্ধি পেয়েছে
            </p>
          </div>

          {/* অ্যাকশন বা ছোট স্ট্যাটস */}
          <div className="grid grid-cols-1 gap-3 w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 flex items-center gap-4 min-w-50">
              <div className="bg-emerald-400/20 p-2 rounded-lg">
                <ArrowUpCircle className="text-emerald-300 w-6 h-6" />
              </div>
              <div>
                <p className="text-emerald-100 text-[10px] font-bold uppercase">
                  মোট কালেকশন
                </p>
                <p className="text-white font-bold text-lg">৳{total}</p>
              </div>
            </div>

            {/* আপনি চাইলে এখানে মোট মেম্বার বা অন্য হিসাবও দেখাতে পারেন */}
            <div className="text-center md:text-right px-4">
              <span className="text-[10px] text-white/60 font-medium italic">
                সর্বশেষ আপডেট: {new Date().toLocaleDateString("en-BD")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LadgerSummary;
