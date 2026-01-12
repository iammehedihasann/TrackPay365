import { useEffect, useState } from "react";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import MemberCard from "./MemberCard";

const MemberList = ({ member }) => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "members"), (snap) => {
      setMembers(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsub();
  }, []);

  const handleDelete = async () => {
    const confirm = window.confirm(
      "আপনি কি নিশ্চিত এই সদস্যকে মুছে ফেলতে চান?"
    );

    if (!confirm) return;

    try {
      await deleteDoc(doc(db, "members", member.id));

      const updatedMembers = members.filter((m) => m.id !== member.id);
      setMembers(updatedMembers);
    } catch (error) {
      console.error("Delete failed:", error.message);
      alert("মুছে ফেলতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Table Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
            সকল সদস্য
            <span className="bg-emerald-100 text-emerald-700 text-sm px-3 py-1 rounded-full font-semibold">
              {members.length} জন
            </span>
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            আপনার সমবায়ের সকল নিবন্ধিত সদস্যদের তালিকা
          </p>
        </div>

        <div className="flex items-center gap-3 text-slate-400 text-sm font-medium bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
          {new Date().toLocaleDateString("bn-BD")}
        </div>
      </div>

      {/* Main Content Area */}
      {members.length === 0 ? (
        <div className="bg-white rounded-4xl border-2 border-dashed border-slate-200 py-20 text-center">
          <h3 className="text-lg font-semibold text-slate-900">
            কোনো সদস্য পাওয়া যায়নি
          </h3>
          <p className="text-slate-500 max-w-xs mx-auto mt-2">
            নতুন সদস্য যোগ করলে তাদের তালিকা এখানে দেখতে পাবেন।
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-4xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* DESKTOP TABLE: Visible on md and up */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    সদস্যের তথ্য
                  </th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    ফোন নম্বর
                  </th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    যোগদানের তারিখ
                  </th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    স্ট্যাটাস
                  </th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                    অ্যাকশন
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE LIST: Visible only on small screens */}
          <div className="md:hidden divide-y divide-slate-100">
            {members.map((m) => (
              <div
                key={m.id}
                className="p-6 active:bg-slate-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-emerald-100">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{m.name}</h4>
                      <p className="text-emerald-600 text-sm font-medium">
                        +৮৮ {m.phone}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="  text-red-500 rounded-2xl  px-2"
                  >
                    মুছুন
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4 bg-slate-50 p-3 rounded-2xl">
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                    যোগদান: {new Date(m.joinDate).toLocaleDateString("bn-BD")}
                  </div>
                  <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full text-[10px] font-black text-emerald-700 uppercase">
                    সক্রিয়
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberList;
