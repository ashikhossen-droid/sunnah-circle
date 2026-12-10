import React from 'react';
import { 
  LayoutDashboard, Package, ShoppingCart, 
  Wallet, Settings, Store, ExternalLink 
} from 'lucide-react';
import { useVendor } from '../context/VendorContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, products, orders, payouts } = useVendor();

  const navItems = [
    {
      id: 'dashboard',
      label: 'ড্যাশবোর্ড ওভারভিউ',
      icon: LayoutDashboard
    },
    {
      id: 'products',
      label: 'পণ্য ক্যাটালগ',
      icon: Package,
      badge: products.length
    },
    {
      id: 'orders',
      label: 'অর্ডার ও ফুলফিলমেন্ট',
      icon: ShoppingCart,
      badge: orders.filter(o => o.status === 'pending' || o.status === 'processing').length
    },
    {
      id: 'finances',
      label: 'ব্যালেন্স ও পে-আউট',
      icon: Wallet
    },
    {
      id: 'settings',
      label: 'দোকান প্রোফাইল সেটিংস',
      icon: Settings
    }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200/80 p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-65px)]">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          নেভিগেশন মেনু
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
                  ? 'bg-emerald-50 text-emerald-700 shadow-2xs' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-emerald-200 text-emerald-800' : 'bg-slate-100 text-slate-600'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Support Card */}
      <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70 text-xs">
        <p className="font-bold text-slate-800">মার্চেন্ট সাপোর্ট ২৪/৭</p>
        <p className="text-[11px] text-slate-500 mt-0.5">পণ্য অনুমোদন বা পেআউটে সহায়তার জন্য সুন্নাহ সার্কেল মার্চেন্ট হেল্পডেস্কে যোগাযোগ করুন।</p>
        <a 
          href="mailto:sellersupport@sunnahcircle.com"
          className="inline-block mt-2.5 text-[11px] font-bold text-emerald-700 hover:underline"
        >
          ইমেইল পাঠান &rarr;
        </a>
      </div>
    </aside>
  );
}
