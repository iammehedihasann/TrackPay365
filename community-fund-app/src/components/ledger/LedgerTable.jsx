import { useContext } from "react";
import { FundContext } from "../../context/FundContext";
import { ReceiptText, ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react";

const LadgerTable = () => {
  const { members, contributions } = useContext(FundContext);

  const getMemberName = (id) =>
    members.find((m) => m.id === id)?.name || "অপরিচিত";

  // Error fix: length small letter এবং return যোগ করা হয়েছে
  if (!contributions || contributions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 bg-white rounded-xl2 border-2 border-dashed border-slate-100 mx-4">
        <div className="bg-slate-50 p-4 rounded-full mb-4">
          <ReceiptText className="w-10 h-10 text-slate-300" />
        </div>
        <p className="text-slate-500 font-medium">এখানে কোনো লেজার তথ্য নেই!</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
      {/* Table Header Section */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <ReceiptText className="text-emerald-600 w-5 h-5" />
          লেনদেন লেজার (Ledger)
        </h3>
        <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-tighter">
          Total: {contributions.length} Trx
        </span>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">
                তারিখ
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">
                সদস্য
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">
                সপ্তাহ
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">
                ক্রেডিট (In)
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">
                ডেবিট (Out)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {contributions.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-300" />
                    {c.paidDate || "N/A"}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-bold text-slate-800">
                    {getMemberName(c.memberId)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg">
                    {c.week}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-emerald-600 font-bold">
                    <ArrowDownLeft className="w-4 h-4" />৳{c.amount}
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-slate-300">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {contributions.map((c) => (
          <div
            key={c.id}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                {c.paidDate} • {c.week}
              </div>
              <div className="font-bold text-slate-800 text-base">
                {getMemberName(c.memberId)}
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-emerald-600 font-black text-lg">
                <span className="text-xs">৳</span>
                {c.amount}
              </div>
              <div className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
                CREDIT
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LadgerTable;
