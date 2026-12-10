import React from 'react';
import { 
  TrendingUp, DollarSign, Store, ShoppingCart, 
  Users, CheckSquare, ArrowUpRight, AlertCircle, 
  PieChart, CreditCard, ShieldCheck, ExternalLink, Layers
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function OverviewTab() {
  const { 
    stats, 
    vendors, 
    orders, 
    customers,
    categoryStats,
    paymentStats,
    pendingModerationCount, 
    pendingPayoutsCount, 
    setActiveTab 
  } = useAdmin();

  const gmv = stats?.total_gmv || 36470;
  const platformRevenue = stats?.platform_revenue || 3586;
  const totalOrders = stats?.total_orders || orders.length;
  const totalVendors = vendors.length || 7;
  const totalCustomers = customers.length || 5;

  return (
    <div className="space-y-6">
      {/* Alert Banner for pending tasks */}
      {(pendingModerationCount > 0 || pendingPayoutsCount > 0) && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-800">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div>
              <span className="font-bold">মনোযোগ প্রয়োজন: </span>
              <span>
                {pendingModerationCount > 0 && `${pendingModerationCount} টি নতুন পণ্য অনুমোদনের অপেক্ষায় আছে। `}
                {pendingPayoutsCount > 0 && `${pendingPayoutsCount} টি পেআউট আবেদন ক্লিয়ারেন্স বাকি।`}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            {pendingModerationCount > 0 && (
              <button 
                onClick={() => setActiveTab('moderation')}
                className="px-3 py-1.5 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 shadow-2xs"
              >
                পণ্য রিভিউ করুন
              </button>
            )}
            {pendingPayoutsCount > 0 && (
              <button 
                onClick={() => setActiveTab('payouts')}
                className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 shadow-2xs"
              >
                পেআউট ক্লিয়ার করুন
              </button>
            )}
          </div>
        </div>
      )}

      {/* 5 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* KPI 1: GMV */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase">মোট গ্রস জিএমভি</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            ৳{gmv.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> প্ল্যাটফর্ম সেলস টার্নওভার
          </div>
        </div>

        {/* KPI 2: Platform Revenue */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase">প্ল্যাটফর্ম কমিশন</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 tracking-tight">
            ৳{platformRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            ৮-১০% কমিশন রেভিনিউ
          </div>
        </div>

        {/* KPI 3: Total Orders */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase">মোট অর্ডার সংখ্যা</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {totalOrders}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            সফল ও প্রসেসিং অর্ডার
          </div>
        </div>

        {/* KPI 4: Active Vendors */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase">ভেরিফাইড ভেন্ডরস</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {totalVendors} টি
          </div>
          <div className="text-[11px] text-purple-600 font-medium mt-1">
            মদিনা, আতর, পোশাক, কিতাব ও টেক
          </div>
        </div>

        {/* KPI 5: Active Customers */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs cursor-pointer hover:border-emerald-500 transition-colors"
             onClick={() => setActiveTab('customers')}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-slate-500 uppercase">গ্রাহক সংখ্যা</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {totalCustomers} জন
          </div>
          <div className="text-[11px] text-blue-600 font-medium mt-1 flex items-center gap-1">
            ম্যানেজ করুন &rarr;
          </div>
        </div>
      </div>

      {/* Analytics Visual Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Product Distribution */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-black text-slate-900">ক্যাটাগরি ভিত্তিক পণ্য বণ্টন</h3>
            </div>
            <span className="text-xs text-slate-400 font-bold">লাইভ ক্যাটালগ</span>
          </div>

          <div className="space-y-3">
            {(categoryStats && categoryStats.length > 0 ? categoryStats : [
              { name: 'মদিনার খেজুর ও ড্রাই ফ্রুটস', product_count: 10 },
              { name: 'প্রিমিয়াম আতর ও হালাল সুগন্ধি', product_count: 11 },
              { name: 'সুন্নাহ পাঞ্জাবি ও জুব্বা', product_count: 11 },
              { name: 'পবিত্র কুরআন ও ইসলামিক গ্রন্থ', product_count: 11 },
              { name: 'খাঁটি মধু ও কোল্ড-প্রেসড তেল', product_count: 10 },
              { name: 'জায়নামাজ ও ইসলামিক লাইফস্টাইল', product_count: 11 },
              { name: 'স্মার্ট তসবিহ ও ইসলামিক টেক', product_count: 13 }
            ]).map((cat, idx, arr) => {
              const maxCount = Math.max(12, ...arr.map(c => Number(c.product_count) || 0));
              const percent = Math.min(100, Math.round(((cat.product_count || 1) / maxCount) * 100));
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{cat.name}</span>
                    <span className="text-slate-500">{cat.product_count} টি পণ্য</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Channels Distribution */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-black text-slate-900">পেমেন্ট গেটওয়ে পারফরম্যান্স</h3>
            </div>
            <span className="text-xs text-slate-400 font-bold">লেনদেন চ্যানেল</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 bg-pink-50/70 border border-pink-100 rounded-2xl">
              <div className="text-xs font-bold text-pink-700">বিকাশ (bKash Direct)</div>
              <div className="text-xl font-black text-pink-900 mt-1">৳1,510</div>
              <div className="text-[11px] text-pink-600 mt-0.5">১০০% ভেরিফাইড পেমেন্ট</div>
            </div>

            <div className="p-4 bg-orange-50/70 border border-orange-100 rounded-2xl">
              <div className="text-xs font-bold text-orange-700">নগদ (Nagad Digital)</div>
              <div className="text-xl font-black text-orange-900 mt-1">৳3,600</div>
              <div className="text-[11px] text-orange-600 mt-0.5">ইনস্ট্যান্ট ফান্ডিং</div>
            </div>

            <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-2xl">
              <div className="text-xs font-bold text-blue-700">ভিসা / মাস্টারকার্ড</div>
              <div className="text-xl font-black text-blue-900 mt-1">৳5,800</div>
              <div className="text-[11px] text-blue-600 mt-0.5">প্রিমিয়াম গ্রাহক অর্ডার</div>
            </div>

            <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-2xl">
              <div className="text-xs font-bold text-emerald-700">ক্যাশ অন ডেলিভারি (COD)</div>
              <div className="text-xl font-black text-emerald-900 mt-1">৳2,170</div>
              <div className="text-[11px] text-emerald-600 mt-0.5">ডেলিভারি কালেকশন</div>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs text-slate-600 flex items-center justify-between">
            <span className="font-bold">সিকিউর এসএসএল চেকআউট:</span>
            <span className="text-emerald-700 font-black flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> ১০০% সুরক্ষিত
            </span>
          </div>
        </div>
      </div>

      {/* Vendor Leaderboard Table */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-black text-slate-900">ভেন্ডর মার্চেন্ট পারফরম্যান্স ({vendors.length}টি পার্টনার স্টোর)</h3>
            <p className="text-xs text-slate-500">প্ল্যাটফর্মের নিবন্ধিত বিক্রেতাদের লাইভ সেলস, ক্যাটালগ ও কমিশন পরিসংখ্যান</p>
          </div>
          <button
            onClick={() => setActiveTab('vendors')}
            className="text-xs font-bold text-indigo-600 hover:underline"
          >
            ম্যানেজ করুন &rarr;
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-2.5 px-3">দোকানের নাম</th>
                <th className="py-2.5 px-3">ম্যানেজার ইমেইল</th>
                <th className="py-2.5 px-3">কমিশন রেট</th>
                <th className="py-2.5 px-3">বর্তমান ব্যালেন্স</th>
                <th className="py-2.5 px-3 text-right">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vendors.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3 font-bold text-slate-800 flex items-center gap-2">
                    <img src={v.logo || 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=100'} alt="" className="w-7 h-7 rounded-lg object-cover border border-slate-200" />
                    <span>{v.store_name}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{v.email || v.owner_email || '—'}</td>
                  <td className="py-3 px-3 font-bold text-slate-800">{v.commission_rate}%</td>
                  <td className="py-3 px-3 font-bold text-emerald-600">৳{(v.balance || 0).toLocaleString()}</td>
                  <td className="py-3 px-3 text-right">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      v.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
