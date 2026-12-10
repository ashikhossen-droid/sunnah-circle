import React from 'react';
import { 
  LayoutDashboard, CheckSquare, Users, UserCheck,
  Wallet, ShoppingCart, Settings, ShieldCheck, ShieldAlert 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Sidebar() {
  const { 
    activeTab, 
    setActiveTab, 
    pendingModerationCount, 
    pendingPayoutsCount,
    orders,
    customers,
    auditLogs
  } = useAdmin();

  const navItems = [
    {
      id: 'overview',
      label: 'মার্কেটপ্লেস ওভারভিউ',
      icon: LayoutDashboard
    },
    {
      id: 'moderation',
      label: 'পণ্য অনুমোদন পাইপলাইন',
      icon: CheckSquare,
      badge: pendingModerationCount,
      badgeColor: 'bg-amber-500 text-white'
    },
    {
      id: 'vendors',
      label: 'ভেন্ডর মার্চেন্ট ম্যানেজমেন্ট',
      icon: Users
    },
    {
      id: 'customers',
      label: 'গ্রাহক ও ইউজার তালিকা',
      icon: UserCheck,
      badge: customers.length,
      badgeColor: 'bg-blue-600 text-white'
    },
    {
      id: 'payouts',
      label: 'পেআউট ও ফান্ড ক্লিয়ারেন্স',
      icon: Wallet,
      badge: pendingPayoutsCount,
      badgeColor: 'bg-emerald-500 text-white'
    },
    {
      id: 'orders',
      label: 'সকল মাস্টার অর্ডার্স',
      icon: ShoppingCart,
      badge: orders.length
    },
    {
      id: 'audit_logs',
      label: 'অডিট ও সিকিউরিটি লগ',
      icon: ShieldCheck,
      badge: auditLogs.length,
      badgeColor: 'bg-purple-600 text-white'
    },
    {
      id: 'settings',
      label: 'প্ল্যাটফর্ম গ্লোবাল সেটিংস',
      icon: Settings
    }
  ];

  return (
    <aside className="w-64 bg-[#0B1120] text-slate-300 border-r border-slate-800/80 p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-65px)]">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          অ্যাডমিন কন্ট্রোল
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Security Status Box */}
      <div className="bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>সিস্টেম স্ট্যাটাস: অপটিমাল</span>
        </div>
        <p className="text-[11px] text-slate-500">
          রিয়েল-টাইম ডাটাবেস ও এপিআই স্বাভাবিকভাবে রেসপন্স করছে।
        </p>
      </div>
    </aside>
  );
}
