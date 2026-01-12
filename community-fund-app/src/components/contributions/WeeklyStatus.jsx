import { useContext, useState } from "react";
import { FundContext } from "../../context/FundContext";
import { Calendar, CheckCircle2, XCircle, Search } from "lucide-react";

const WeeklyStatus = () => {
  const { members = [], contributions = [], loading } = useContext(FundContext);
  const [week, setWeek] = useState("");

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
          <span className="text-sm font-medium text-slate-600">
            Loading status…
          </span>
        </div>
      </div>
    );
  }

  const paidIds = contributions
    .filter((c) => c.week === week)
    .map((c) => c.memberId);

  return (
    <div className=" bg-slate-50 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-10">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 lg:p-8 mb-8 overflow-hidden">
          <div className="flex flex-wrap items-center gap-6">
            {/* Title */}
            <div className="flex items-center gap-4 flex-1 ">
              <div className="bg-emerald-50 p-3 rounded-xl shrink-0">
                <Calendar className="w-5 h-5 text-emerald-600" />
              </div>

              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-semibold text-slate-800 ">
                  সাপ্তাহিক অবস্থা
                </h1>
                <p className="text-sm text-slate-500 l ">
                  নির্বাচিত সপ্তাহের সদস্য পেমেন্ট স্ট্যাটাস
                </p>
              </div>
            </div>

            {/* Week Picker */}
            <div className="w-full sm:w-fit shrink-0">
              <label className=" text-xm font-bold text-slate-600 mb-1 mr-4">
                সপ্তাহ নির্বাচন<span className="text-xl font-bold ml-2">:</span>
              </label>
              <input
                type="week"
                value={week}
                onChange={(e) => setWeek(e.target.value)}
                className="  px-4 py-2  rounded-lg   border border-slate-300  text-sm text-slate-700  focus:outline-none focus:ring-2 focus:ring-emerald-500/30
                  "
              />
            </div>
          </div>
        </div>

        {/* Empty State */}
        {!week ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Search className="h-7 w-7 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700">
              সপ্তাহ নির্বাচন করা হয়নি
            </h3>
            <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
              উপরের ফিল্ড ব্যবহার করে একটি সপ্তাহ নির্বাচন করুন
            </p>
          </div>
        ) : (
          /* Members Grid */
          <div className="    ">
            {members.map((member) => {
              const isPaid = paidIds.includes(member.id);

              return (
                <div
                  key={member.id}
                  className={`
                    bg-white rounded-xl border p-4
                    transition-shadow
                    hover:shadow-sm
                    mb-2
                    ${isPaid ? "border-emerald-200" : "border-red-300"}
                  `}
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div
                      className={`
                        h-12 w-12 rounded-lg
                        flex items-center justify-center
                        font-semibold text-lg
                        ${
                          isPaid
                            ? "bg-emerald-600 text-white"
                            : "bg-red-200 text-slate-600"
                        }
                      `}
                    >
                      {member.name?.charAt(0)?.toUpperCase() || "?"}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 truncate">
                        {member.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        ID: #{member.id?.slice(-6) || "—"}
                      </p>
                    </div>

                    {/* Status */}
                    <div>
                      {isPaid ? (
                        <span
                          className="
                          inline-flex items-center gap-1
                          px-3 py-1 rounded-full
                          bg-emerald-50 text-emerald-700
                          text-xs font-medium
                        "
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Paid
                        </span>
                      ) : (
                        <span
                          className="
                          inline-flex items-center gap-1
                          px-3 py-1 rounded-full
                          bg-amber-50 text-amber-700
                          text-xs font-medium
                        "
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Unpaid
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeeklyStatus;
