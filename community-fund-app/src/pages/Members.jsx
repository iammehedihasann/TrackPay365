import MemberForm from "../components/members/MemberForm";
import MemberList from "../components/members/MemberList";
import AdminOnly from "../routes/AdminOnly";
import { Users, UserPlus, ShieldCheck } from "lucide-react";

const Members = () => {
  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Header Section */}
      <header className="bg-white border-b border-slate-200 mb-8">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <div className="p-1.5 bg-emerald-100 rounded-md">
                  <Users className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest">
                  Member Directory
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                সদস্য <span className="text-emerald-600">ব্যবস্থাপনা</span>
              </h2>
              <p className="text-slate-500 mt-2 text-sm md:text-base font-medium">
                নতুন সদস্য যোগ করুন এবং বর্তমান সদস্যদের তালিকা পরিচালনা করুন।
              </p>
            </div>

            {/* Admin Badge (Visual indicator) */}
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-100 rounded-2xl border border-slate-200">
              <ShieldCheck className="w-5 h-5 text-slate-500" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">
                Admin Control Active
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1  gap-10">
          {/* Form Side (Admin Only) */}
          <AdminOnly>
            <section className="lg:col-span-5">
              <div className="sticky top-8">
                <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                  <div className="bg-slate-900 px-8 py-5 flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/20 rounded-lg">
                      <UserPlus className="text-emerald-400 w-5 h-5" />
                    </div>
                    <h3 className="text-white font-bold text-base">
                      নতুন সদস্য যোগ করুন
                    </h3>
                  </div>
                  <div className="p-8">
                    <MemberForm />
                  </div>
                </div>

                {/* Pro Tip Box */}
                <div className="mt-6 p-6 bg-emerald-50 rounded-4xl border border-emerald-100/50">
                  <p className="text-emerald-800 text-xs leading-relaxed font-medium">
                    <span className="font-bold">টিপস:</span> সদস্যদের সঠিক ফোন
                    নম্বর এবং যোগদানের তারিখ নিশ্চিত করুন যাতে পরবর্তীতে লেজার
                    রিপোর্টে কোনো সমস্যা না হয়।
                  </p>
                </div>
              </div>
            </section>
          </AdminOnly>

          {/* List Side */}
          <section className="lg:col-span-7">
            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                <h3 className="text-slate-800 font-bold flex items-center gap-2">
                  <Users className="w-5 h-5 text-slate-400" />
                  সকল সদস্যের তালিকা
                </h3>
              </div>
              <div className="p-2 md:p-6">
                <MemberList />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Members;
