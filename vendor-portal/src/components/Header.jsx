import React from 'react';
import { 
  Store, ExternalLink, LogOut, Wallet, 
  CheckCircle, ChevronDown, Bell, Sparkles 
} from 'lucide-react';
import { useVendor } from '../context/VendorContext';
import { PORTAL_URLS } from '../services/api';
import SunnahLogo from './SunnahLogo';

export default function Header() {
  const { vendor, user, logout, demoLogin, stats } = useVendor();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-emerald-950/10 shadow-2xs px-4 sm:px-8 py-3.5 flex items-center justify-between">
      {/* Brand & Store Name */}
      <div className="flex items-center gap-3">
        <SunnahLogo size="sm" showText={false} />
        <div className="border-l border-slate-200 pl-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900 text-sm sm:text-base">
              {vendor?.store_name || 'Sunnah Circle Merchant Center'}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <CheckCircle className="w-3 h-3 text-emerald-600" /> ভেরিফাইড হালাল মার্চেন্ট
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            সুন্নাহ সার্কেল সেলার প্ল্যাটফর্ম • কমিশন রেট: <span className="font-bold text-emerald-700">{vendor?.commission_rate || 8}%</span>
          </p>
        </div>
      </div>

      {/* Switch Demo Store & Actions */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Available Balance Chip */}
        <div className="hidden sm:flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5">
          <Wallet className="w-4 h-4 text-emerald-700" />
          <div className="text-left text-xs">
            <span className="block text-[10px] text-slate-500 leading-none">উত্তোলনযোগ্য ব্যালেন্স</span>
            <span className="font-black text-emerald-800 leading-tight">৳{(vendor?.balance || 0).toLocaleString()}</span>
          </div>
        </div>

        {/* Demo Switcher Dropdown */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100 rounded-xl p-1 text-xs">
          <span className="text-[10px] text-slate-400 font-semibold px-2">সুইচ শপ:</span>
          <button
            onClick={() => demoLogin('madinah@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'madinah@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            মদিনা ডেটস
          </button>
          <button
            onClick={() => demoLogin('attar@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'attar@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            আতর ও উদ
          </button>
          <button
            onClick={() => demoLogin('attire@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'attire@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            পোশাক
          </button>
          <button
            onClick={() => demoLogin('books@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'books@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            কুরআন ও কিতাব
          </button>
          <button
            onClick={() => demoLogin('herbal@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'herbal@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            সুন্নাহ হারবাল
          </button>
          <button
            onClick={() => demoLogin('decor@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'decor@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            লাইফস্টাইল
          </button>
          <button
            onClick={() => demoLogin('tech@sunnahcircle.com', 'vendor123')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all ${
              user?.email === 'tech@sunnahcircle.com' ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            সুন্নাহ টেক
          </button>
        </div>

        {/* Open Storefront */}
        <a 
          href={PORTAL_URLS.store} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-700 px-3 py-2 rounded-xl border border-slate-200 hover:bg-emerald-50 transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5 text-emerald-700" />
          <span className="hidden sm:inline">গ্রাহক স্টোরফ্রন্ট</span>
        </a>

        {/* Logout */}
        <button
          onClick={logout}
          className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
