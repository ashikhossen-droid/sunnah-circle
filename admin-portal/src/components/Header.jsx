import React from 'react';
import { 
  ShieldCheck, ExternalLink, Store, ShoppingBag, 
  LogOut, Bell, Sparkles 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { PORTAL_URLS } from '../services/api';
import SunnahLogo from './SunnahLogo';

export default function Header() {
  const { user, logout, pendingModerationCount } = useAdmin();

  return (
    <header className="sticky top-0 z-30 bg-[#064E3B] text-white border-b border-emerald-900 shadow-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
      {/* Brand & Super Admin Title */}
      <div className="flex items-center gap-3">
        <SunnahLogo size="md" light={true} />
        <div className="hidden sm:block border-l border-emerald-700/60 pl-3 ml-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/30">
              <Sparkles className="w-3 h-3 text-amber-300" /> সেন্ট্রাল কন্ট্রোল টাওয়ার
            </span>
          </div>
          <p className="text-[11px] text-emerald-200">
            গভর্ন্যান্স, হালাল পণ্য মডারেশন, গ্রাহক সিকিউরিটি ও রাজস্ব লেজার
          </p>
        </div>
      </div>

      {/* External Links & User Menu */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Link to Storefront */}
        <a
          href={PORTAL_URLS.store}
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-emerald-100 hover:text-white px-3 py-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-900 border border-emerald-700/60 transition-all"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
          <span>গ্রাহক স্টোর</span>
          <ExternalLink className="w-3 h-3 text-emerald-300" />
        </a>

        {/* Link to Vendor Portal */}
        <a
          href={PORTAL_URLS.vendor}
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex items-center gap-1.5 text-xs font-bold text-emerald-100 hover:text-white px-3 py-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-900 border border-emerald-700/60 transition-all"
        >
          <Store className="w-3.5 h-3.5 text-emerald-300" />
          <span>সেলার সেন্টার</span>
          <ExternalLink className="w-3 h-3 text-emerald-300" />
        </a>

        {/* Admin Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-emerald-800">
          <img 
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} 
            alt="Admin" 
            className="w-8 h-8 rounded-full border border-emerald-500 object-cover"
          />
          <div className="hidden lg:block text-left text-xs">
            <span className="font-bold text-white block truncate max-w-[120px]">{user?.name || 'Super Admin'}</span>
            <span className="text-[10px] text-amber-300 font-semibold uppercase">Super Administrator</span>
          </div>
          <button
            onClick={logout}
            className="p-2 text-emerald-300 hover:text-rose-300 rounded-xl hover:bg-emerald-900 transition-colors ml-1"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
