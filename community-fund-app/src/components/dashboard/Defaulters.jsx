import { useContext } from "react";
import { FundContext } from "../../context/FundContext";
import { AlertCircle, CheckCircle2, BellRing, UserX } from "lucide-react";

const WEEKLY_AMOUNT = 100;

const Defaulters = () => {
  const { members, contributions } = useContext(FundContext);

  // ডিফল্টার ফিল্টার করার লজিক
  const defaulters = members.filter((member) => {
    const paid = (contributions || []).some((c) => c.memberId === member.id);
    return !paid;
  });

  return (
    <div className="w-full">
      {defaulters.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 px-4 bg-emerald-50/50 rounded-4xl border border-dashed border-emerald-200 text-center">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
          <h4 className="text-emerald-900 font-bold text-sm">সবাই আপডেট!</h4>
          <p className="text-emerald-600/70 text-[10px] mt-1 font-medium uppercase tracking-wider">
            কোনো ডিফল্টার নেই 🎉
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-122.5 overflow-y-auto pr-2 custom-scrollbar">
          {defaulters.map((m) => (
            <div
              key={m.id}
              className="group flex items-center justify-between p-3 bg-white border border-slate-100 rounded-2xl hover:border-red-100 hover:shadow-md hover:shadow-red-50 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                {/* Avatar with Status Dot */}
                <div className="relative">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-200">
                    {m.name ? m.name.charAt(0) : "?"}
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></div>
                </div>

                <div>
                  <p className="font-bold text-slate-800 text-sm group-hover:text-red-600 transition-colors leading-none">
                    {m.name}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">
                    বাকি: <span className="text-red-500">৳{WEEKLY_AMOUNT}</span>
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                title="স্মরণ করিয়ে দিন"
                className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all active:scale-90 border border-transparent hover:border-red-100"
              >
                <BellRing className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Footer Insight */}
      {defaulters.length > 0 && (
        <div className="mt-6 p-4 bg-slate-900 rounded-2xl flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg">
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-[10px] text-slate-300 leading-tight">
            <span className="text-white font-bold italic">
              দ্রুত ব্যবস্থা নিন!
            </span>{" "}
            <br />
            সংগৃহীত হতে আরও ৳{defaulters.length * WEEKLY_AMOUNT} বাকি আছে।
          </p>
        </div>
      )}
    </div>
  );
};

export default Defaulters;
