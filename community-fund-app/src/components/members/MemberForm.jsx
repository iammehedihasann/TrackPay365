import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";

const MemberForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "members"), {
        name,
        phone,
        status: "active",
        joinDate: new Date().toISOString(),
      });
      setName("");
      setPhone("");
      alert("সদস্য সফলভাবে যোগ করা হয়েছে!"); // Replace with a Toast later
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center py-6 md:py-12 px-4">
      <div className="w-full max-w-5xl">
        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-8">
          <button className="flex items-center text-sm font-semibold text-gray-500 hover:text-emerald-600 transition-colors group">
            <div className="p-2 rounded-xl group-hover:bg-emerald-50 mr-2 transition-all">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </div>
            ফিরে যান
          </button>
          <div className="hidden md:block text-right">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
              নতুন এন্ট্রি
            </p>
            <p className="text-sm text-gray-400">সদস্য ব্যবস্থাপনা প্যানেল</p>
          </div>
        </div>

        {/* Main Card Container */}
        <div className="bg-white rounded-4xl shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Side: Desktop Info Pane (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:col-span-5 bg-emerald-600 p-12 flex-col justify-between text-white">
              <div>
                <div className="w-12 h-12 bg-white/20 rounded-2xl backdrop-blur-md flex items-center justify-center mb-8">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold leading-tight">
                  সদস্যপদ <br />
                  নিবন্ধন করুন
                </h2>
                <p className="mt-4 text-emerald-100 leading-relaxed">
                  কমিউনিটি ফান্ডে নতুন সদস্য যোগ করার মাধ্যমে আমাদের সমবায়কে আরও
                  শক্তিশালী করুন।
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-emerald-100">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                    ✓
                  </div>
                  তাত্ক্ষণিক ডাটাবেস আপডেট
                </div>
                <div className="flex items-center gap-3 text-sm text-emerald-100">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                    ✓
                  </div>
                  স্বয়ংক্রিয় এসএমএস নোটিফিকেশন
                </div>
              </div>
            </div>

            {/* Right Side: Form Pane */}
            <div className="lg:col-span-7 p-8 md:p-12">
              <div className="mb-10 lg:hidden">
                <h2 className="text-2xl font-bold text-gray-900">
                  নতুন সদস্য যোগ করুন
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  সঠিক তথ্য দিয়ে ফর্মটি পূরণ করুন
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Full Name Input */}
                <div className="group space-y-2">
                  <label className="block text-[13px] font-bold text-gray-500 uppercase tracking-wider ml-1 group-focus-within:text-emerald-600 transition-colors">
                    সদস্যের নাম
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="উদা: মোঃ আব্দুল করিম"
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-base text-gray-900 placeholder:text-gray-300"
                    required
                  />
                </div>

                {/* Phone Number Input */}
                <div className="group space-y-2">
                  <label className="block text-[13px] font-bold text-gray-500 uppercase tracking-wider ml-1 group-focus-within:text-emerald-600 transition-colors">
                    ফোন নম্বর
                  </label>
                  <div className="relative">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center pr-3 border-r border-gray-200">
                      <span className="text-gray-400 font-semibold text-sm">
                        +৮৮
                      </span>
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full pl-20 pr-5 py-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-base text-gray-900 placeholder:text-gray-300 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-6 flex flex-col sm:flex-row gap-4 ">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white font-bold py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-emerald-200 active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>সদস্য নিশ্চিত করুন</span>
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="flex-1 py-4 text-sm font-bold text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-2xl transition-all"
                  >
                    বাতিল
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Desktop Footer Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-1 gap-8 px-4">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
              ১
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              সদস্যের নাম এবং মোবাইল নম্বর ডাটাবেসে চিরস্থায়ীভাবে সংরক্ষিত হবে।
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
              ২
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              ফোন নম্বরটি অবশ্যই ১১ ডিজিটের সচল নম্বর হতে হবে।
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
              ৩
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              যেকোনো টেকনিক্যাল সমস্যায় এডমিনের সাথে সরাসরি যোগাযোগ করুন।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberForm;
