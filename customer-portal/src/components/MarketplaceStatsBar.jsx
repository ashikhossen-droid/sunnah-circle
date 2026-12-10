import React from 'react';
import { Award, PackageCheck, ShieldCheck, Star, History, CheckCircle2 } from 'lucide-react';

export default function MarketplaceStatsBar({ totalProducts = 210, totalVendors = 7 }) {
  const milestones = [
    {
      icon: Award,
      value: '২০২২ থেকে',
      label: '৪+ বছরের বিশ্বস্ত ঐতিহ্য',
      sub: 'প্রতিষ্ঠিত: সেপ্টেম্বর ২০২২',
      tone: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      icon: PackageCheck,
      value: `${totalProducts}+ পণ্য`,
      label: `${totalVendors}টি ভেরিফাইড পার্টনার শপ`,
      sub: 'সরাসরি মূল উৎস থেকে সংগৃহীত',
      tone: 'bg-amber-50 text-amber-900 border-amber-200'
    },
    {
      icon: ShieldCheck,
      value: '২৮,৫০০+',
      label: 'সফল ডেলিভারি সম্পন্ন',
      sub: 'সারাদেশে ক্যাশ অন ডেলিভারি',
      tone: 'bg-slate-100 text-slate-800 border-slate-200'
    },
    {
      icon: Star,
      value: '৪.৯ / ৫.০',
      label: '১২,৪০০+ ভেরিফাইড রিভিউ',
      sub: '১০০% হালাল ও মান যাচাইকৃত',
      tone: 'bg-teal-50 text-teal-900 border-teal-200'
    }
  ];

  const timelineTags = [
    '২০২২: মদিনা খেজুর ও আতর দিয়ে যাত্রা শুরু',
    '২০২৩: কুরআন, কিতাব ও সুন্নাহ টেক হাব সংযোজন',
    '২০২৪: ১০,০০০+ পরিবারের আস্থার ঠিকানা',
    '২০২৫–২৬: ২১০+ খাঁটি ইসলামিক পণ্যের পূর্ণাঙ্গ মার্কেটপ্লেস'
  ];

  return (
    <section
      aria-label="সুন্নাহ সার্কেল ৪ বছরের ঐতিহ্য ও নির্ভরযোগ্যতার পরিসংখ্যান"
      className="max-w-7xl mx-auto px-4 mt-6"
    >
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {milestones.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.tone}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums leading-tight">
                    {item.value}
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5 truncate">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800">
            <History className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span>যাত্রার মাইলফলক:</span>
          </span>
          {timelineTags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 font-medium text-slate-700">
              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
