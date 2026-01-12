import { useContext } from "react";
import { FundContext } from "../../context/FundContext";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";

const MemberCard = ({ member }) => {
  const { members, setMembers } = useContext(FundContext);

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
    <tr className="group hover:bg-slate-50/80 transition-all duration-200">
      {/* Name & Avatar */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-110 transition-transform">
            {member.name.charAt(0)}
          </div>
          <div className="text-sm font-bold text-slate-800 tracking-tight">
            {member.name}
          </div>
        </div>
      </td>

      {/* Phone Number */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
          <span className="text-slate-300 text-xs">+৮৮</span>
          {member.phone}
        </div>
      </td>

      {/* Join Date */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-slate-500 font-medium">
          {new Date(member.joinDate).toLocaleDateString("bn-BD", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </td>

      {/* Status Badge */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          সক্রিয়
        </span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button
          onClick={() => handleDelete(member.id)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-all active:scale-95 group/btn"
        >
          <span>মুছুন</span>
        </button>
      </td>
    </tr>
  );
};

export default MemberCard;
