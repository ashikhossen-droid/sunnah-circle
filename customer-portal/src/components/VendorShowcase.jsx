import React from 'react';
import { Store, CheckCircle, Star, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function VendorShowcase() {
  const { vendors, selectedVendor, setSelectedVendor, setSelectedCategory, setSearchQuery } = useShop();

  if (!vendors || vendors.length === 0) return null;

  const handleSelectVendor = (vendorId) => {
    setSelectedVendor(vendorId);
    setSelectedCategory('all');
    setSearchQuery('');
    const section = document.getElementById('all-products-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-6 gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-[11px] font-bold tracking-wide uppercase mb-2 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>ভেরিফাইড হালাল মার্চেন্টস</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Store className="w-5 h-5 text-emerald-700" />
            <span>অফিশিয়াল সুন্নাহ পার্টনার স্টোরস ({vendors.length}টি শপ)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            মদিনার খেজুর, এরাবিয়ান আতর, হস্তনির্মিত পোশাক, ইসলামিক কিতাব ও স্মার্ট সুন্নাহ টেক গ্যাজেটের অনুমোদিত শপসমূহ
          </p>
        </div>
      </div>

      {/* 6 Store Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {vendors.map((v) => {
          const isSelected = selectedVendor === v.id;
          return (
            <div
              key={v.id}
              onClick={() => handleSelectVendor(v.id)}
              className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col justify-between group shadow-xs hover:shadow-xl hover:-translate-y-1 ${
                isSelected 
                  ? 'border-emerald-600 ring-2 ring-emerald-500/20 shadow-md' 
                  : 'border-emerald-950/10 hover:border-emerald-500/40'
              }`}
            >
              <div>
                {/* Banner Header with Store Logo */}
                <div className="relative h-28 bg-emerald-900 overflow-hidden">
                  <img
                    src={v.banner || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800'}
                    alt={v.store_name}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800'; }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  {/* Verified Store Pill */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-extrabold text-emerald-800 shadow-sm flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{v.id === 'ven-006' || v.id === 'ven-007' ? '২০২৩ থেকে ভেরিফাইড' : '২০২২ থেকে ভেরিফাইড'}</span>
                  </div>

                  {/* Rating & Product Count Badges */}
                  <div className="absolute bottom-2.5 left-20 right-3 flex items-center justify-between text-white text-[11px] font-bold">
                    <span className="flex items-center gap-1 text-amber-300">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{v.avg_rating || '5.0'}</span>
                    </span>
                    <span className="bg-emerald-800/80 backdrop-blur-sm px-2 py-0.5 rounded-md text-[10px] border border-emerald-400/20">
                      {v.product_count || 6} টি পণ্য
                    </span>
                  </div>
                </div>

                {/* Overlapping Round Logo */}
                <div className="relative px-5 pt-0">
                  <div className="-mt-9 mb-3 relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-white">
                    <img
                      src={v.logo || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=150'}
                      alt={v.store_name}
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=150'; }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Title and Description */}
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors line-clamp-1">
                    {v.store_name}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {v.description || '১০০% খাঁটি ও হালাল ইসলামিক সুন্নাহ পণ্যের অনুমোদিত স্টোর।'}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-5 py-3.5 mt-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-emerald-700 transition-colors">
                <span className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                  {v.owner_name}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 group-hover:translate-x-0.5 transition-transform">
                  <span>স্টোর ভিজিট করুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
