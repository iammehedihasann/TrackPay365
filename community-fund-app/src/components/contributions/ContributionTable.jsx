import { useContext } from "react";
import { FundContext } from "../../context/FundContext";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";

const ContributionTable = () => {
  const { members, contributions, setContributions } = useContext(FundContext);

  const handleDelete = async (id) => {
    const confirm = window.confirm("অনুদান টি মুছে ফেলুন ");
    if (!confirm) return;

    // Optimistically update UI
    setContributions(contributions.filter((c) => c.id !== id));
    try {
      await deleteDoc(doc(db, "contributions", id));
    } catch (err) {
      alert("মুছে ফেলতে সমস্যা হয়েছে, আবার চেষ্টা করুন", err.message);
      // rollback on failure
      setContributions(contributions);
    }
  };

  const getMemberName = (id) =>
    members.find((m) => m.id === id)?.name || "অপরিচিত ";

  if (contributions.length === 0)
    return (
      <p className="text-center text-gray-500 mt-6">
        এখনো কোনো অনুদান প্রদান করা হয় নি!
      </p>
    );
  return (
    <div className="mt-6 space-y-4">
      {/* Mobile cards */}
      <div className="grid gap-3 md:hidden">
        {contributions.map((c) => (
          <div
            key={c.id}
            className="border rounded-lg shadow-sm p-3 bg-white space-y-2"
          >
            <div className="flex justify-between text-sm text-gray-600">
              <span className="font-semibold text-gray-800">
                {getMemberName(c.memberId)}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-gray-100">
                {c.week}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Amount</span>
              <span className="font-semibold">TK {c.amount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Paid Date</span>
              <span className="font-semibold">{c.paidDate || "_"}</span>
            </div>
            <div className="flex items-center justify-between">
              <td className=" hover:bg-gray-50 transition p-4">
                {(() => {
                  const isPaid =
                    (c.status && c.status.toLowerCase() === "paid") ||
                    c.paidDate ||
                    Number(c.amount) > 0;
                  return (
                    <span
                      className={`px-4 py-1 rounded-3xl text-xs font-medium ${
                        isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {isPaid ? "Paid" : "Unpaid"}
                    </span>
                  );
                })()}
              </td>
              <button
                onClick={() => handleDelete(c.id)}
                className="bg-red-600 text-white text-xs px-3 py-1 rounded hover:bg-red-700"
              >
                মুছে ফেলুন
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="overflow-x-auto hidden md:block">
        <table className="min-w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Member
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Week
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Amount
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Paid Date
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {contributions.map((c) => (
              <tr
                key={c.id}
                className="border-t hover:bg-gray-50 transition text-center "
              >
                <td className="border-t hover:bg-gray-50 transition">
                  {getMemberName(c.memberId)}
                </td>
                <td className="border-t hover:bg-gray-50 transition">
                  {c.week}
                </td>
                <td className="border-t hover:bg-gray-50 transition">
                  TK {c.amount}
                </td>
                <td className="border-t hover:bg-gray-50 transition">
                  {c.paidDate || "_"}
                </td>
                <td className="border-t hover:bg-gray-50 transition p-4">
                  {(() => {
                    const isPaid =
                      (c.status && c.status.toLowerCase() === "paid") ||
                      c.paidDate ||
                      Number(c.amount) > 0;
                    return (
                      <span
                        className={`px-4 py-1 rounded-3xl text-xs font-medium ${
                          isPaid
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {isPaid ? "Paid" : "Unpaid"}
                      </span>
                    );
                  })()}
                </td>
                <td className="border-t hover:bg-gray-50 transition p-4">
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="bg-red-800 text-white text-xs border-none rounded mx-2 p-1"
                  >
                    মুছে ফেলুন
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContributionTable;
