import React, { useState } from 'react';
import { Mail, Sparkles, ShieldCheck, Gift, CheckCircle2, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function VipCommunityClub() {
  const { showToast } = useShop();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('অনুগ্রহ করে সঠিক ইমেইল ঠিকানা দিন', 'error');
      return;
    }
    setIsSubscribed(true);
    showToast('বারাকাহ ক্লাবে স্বাগতম! আপনার স্পেশাল ১০% কুপন কোড: BARAKAH10', 'success');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#044733] via-[#065F46] to-[#047857] text-white p-8 sm:p-12 shadow-xl border border-emerald-400/20">
        {/* Arabesque Geometric Pattern Texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FDE68A_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>

        {/* Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-300/30 text-xs font-black uppercase tracking-wider backdrop-blur-md">
              <Gift className="w-4 h-4 text-amber-300" />
              <span>সুন্নাহ সার্কেল এক্সক্লুসিভ মেম্বারশিপ</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
              বারাকাহ ক্লাবে যুক্ত হোন, প্রথম অর্ডারে পান <span className="text-amber-300 underline decoration-amber-400/50">১০% বিশেষ ছাড়</span>
            </h2>

            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl leading-relaxed">
              সরাসরি মদিনা শরিফের ফ্রেশ খেজুর আমদানি, খাঁটি কাঁচা মধুর নতুন মৌসুম এবং নতুন এরাবিয়ান আতরের আগমনী বার্তা সবার আগে সরাসরি আপনার ইমেইলে পৌঁছে যাবে।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-emerald-200">
              <span className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-amber-300" /> ১০০% হালাল ও স্প্যামমুক্ত
              </span>
              <span className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-amber-300" /> কুপন কোড: BARAKAH10
              </span>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-5 bg-black/25 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg">
            {isSubscribed ? (
              <div className="text-center py-4 space-y-2">
                <div className="w-12 h-12 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center mx-auto font-black text-xl shadow-md">
                  ✓
                </div>
                <h3 className="text-base font-black text-white">মাশাআল্লাহ! আপনি এখন বারাকাহ মেম্বার</h3>
                <p className="text-xs text-emerald-200">চেকআউটে কুপন কোড <b>BARAKAH10</b> ব্যবহার করে ১০% ছাড় উপভোগ করুন।</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <label className="block text-xs font-bold text-emerald-100">
                  আপনার ইমেইল ঠিকানা দিন:
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-inner"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 group"
                >
                  <span>১০% ছাড়ের কোড নিন</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
