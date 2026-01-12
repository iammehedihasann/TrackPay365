import ContributionTable from "../components/contributions/ContributionTable";
import AddContribution from "../components/contributions/AddContribution";
import WeeklyStatus from "../components/contributions/WeeklyStatus";
import { PlusCircle, ListOrdered, BarChart3, Coins } from "lucide-react";

const Contributions = () => {
  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <header className="bg-white border-b border-slate-200 mb-8">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-amber-100 rounded-md">
                <Coins className="w-4 h-4 text-amber-600" />
              </div>
              <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">
                Transaction Manager
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">
              সাপ্তাহিক <span className="text-amber-600">অনুদান</span>
            </h2>
            <p className="text-slate-500 mt-2 text-sm">
              সদস্যদের অবদান রেকর্ড ও সাপ্তাহিক রিপোর্ট।
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-8">
            <section className="bg-white rounded-3xl border overflow-hidden ">
              <div className="bg-slate-900 px-6 py-4 flex items-center gap-3">
                <PlusCircle className="text-amber-400 w-5 h-5" />
                <h3 className="text-white font-bold text-sm">
                  নতুন অনুদান যোগ করুন
                </h3>
              </div>
              <div className="p-6">
                <AddContribution />
              </div>
            </section>

            <section className="bg-white rounded-3xl border overflow-hidden">
              <div className="bg-amber-600 px-6 py-4 flex items-center gap-3">
                <BarChart3 className="text-white w-5 h-5" />
                <h3 className="text-white font-bold text-sm">
                  সাপ্তাহিক স্ট্যাটাস
                </h3>
              </div>
              <div className="p-4">
                <WeeklyStatus />
              </div>
            </section>
          </div>

          <div className="lg:col-span-7">
            <section className="bg-white rounded-3xl border h-full">
              <div className="px-8 py-6 border-b flex items-center gap-3">
                <ListOrdered className="w-5 h-5 text-slate-600" />
                <h3 className="font-bold">অনুদান তালিকা</h3>
              </div>
              <div className="p-6 overflow-x-auto">
                <ContributionTable />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contributions;
