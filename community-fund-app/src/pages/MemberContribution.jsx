import { useState, useContext, useEffect } from "react";
import { FundContext } from "../context/FundContext";
import { AuthContext } from "../context/AuthContext";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

import toast, { Toaster } from "react-hot-toast";
import confetti from "canvas-confetti";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Coins,
  CalendarDays,
  User,
  Loader2,
} from "lucide-react";

const MemberContribution = () => {
  const { user } = useContext(AuthContext);
  const { members } = useContext(FundContext);

  const [amount, setAmount] = useState("");
  const [week, setWeek] = useState("");
  const [manualName, setManualName] = useState("");
  const [loading, setLoading] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });

  // Auto-fill name if logged-in user is a member
  useEffect(() => {
    if (user?.uid && members?.length > 0) {
      const found = members.find((m) => m.id === user.uid);
      if (found?.name) setManualName(found.name);
    }
  }, [user, members]);

  const triggerSuccess = () => {
    confetti({
      particleCount: 140,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#10b981", "#34d399", "#059669", "#ffffff"],
    });

    toast.success("সফলভাবে জমা হয়েছে!", {
      duration: 5000,
      position: "top-center",
      style: {
        borderRadius: "16px",
        background: "#064e3b",
        color: "#fff",
        padding: "16px 24px",
        fontWeight: 500,
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!manualName.trim()) {
      setFormStatus({ type: "error", message: "আপনার নাম লিখুন" });
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setFormStatus({ type: "error", message: "সঠিক টাকার পরিমাণ দিন" });
      return;
    }
    if (!week) {
      setFormStatus({ type: "error", message: "সপ্তাহ নির্বাচন করুন" });
      return;
    }

    setLoading(true);
    setFormStatus({ type: "", message: "" });

    try {
      await addDoc(collection(db, "contributions"), {
        memberId: user?.uid || "manual",
        memberName: manualName.trim(),
        amount: Number(amount),
        week: week.trim(),
        paidDate: new Date().toLocaleDateString("bn-BD"),
        createdAt: serverTimestamp(),
      });

      triggerSuccess();

      setAmount("");
      setWeek("");
      setFormStatus({
        type: "success",
        message: "আপনার অনুদান সফলভাবে জমা হয়েছে!",
      });

      setTimeout(() => setFormStatus({ type: "", message: "" }), 6000);
    } catch (err) {
      console.error("Contribution error:", err);
      setFormStatus({
        type: "error",
        message: "জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 py-8 px-4 sm:px-6">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl shadow-xl shadow-emerald-100/40 border border-slate-100/80 overflow-hidden">
          {/* Header */}
          <div className="bg-linear-to-br from-emerald-600 to-emerald-700 p-9 text-center relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <Coins className="w-14 h-14 text-emerald-200 mx-auto mb-4 drop-shadow-md" />
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              সাপ্তাহিক অনুদান
            </h1>
            <p className="text-emerald-100/90 mt-2 text-sm font-medium">
              Weekly Fund Contribution
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Status Messages */}
            {formStatus.message && (
              <div
                className={`mb-6 p-4 rounded-2xl flex items-center gap-3 text-sm font-medium border animate-fade-in ${
                  formStatus.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-red-50 text-red-800 border-red-200"
                }`}
              >
                {formStatus.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" />
                )}
                <span>{formStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <User size={16} />
                  সদস্যের নাম
                </label>
                <input
                  type="text"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder="আপনার পূর্ণ নাম"
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none transition-all font-medium text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Amount */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    টাকার পরিমাণ (৳)
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-lg">
                      ৳
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="৫০০"
                      className="w-full pl-12 pr-5 py-4 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none transition-all font-medium text-slate-800"
                    />
                  </div>
                </div>

                {/* Week */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <CalendarDays size={16} />
                    সপ্তাহ
                  </label>
                  <input
                    type="week"
                    value={week}
                    onChange={(e) => setWeek(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none transition-all font-medium text-slate-800 uppercase tracking-wide"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`
                  w-full py-5 rounded-2xl font-bold text-lg text-white
                  flex items-center justify-center gap-3 transition-all active:scale-[0.98]
                  shadow-lg shadow-emerald-200/50
                  ${
                    loading
                      ? "bg-emerald-400 cursor-not-allowed"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }
                `}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    জমা হচ্ছে...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    জমা দিন
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-xs text-slate-400 mt-8 font-medium">
              সঠিক তথ্য প্রদানের জন্য ধন্যবাদ • ফান্ডের উন্নতিতে আপনার অবদান
              অমূল্য
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberContribution;
