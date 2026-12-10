import React, { useState } from 'react';
import { 
  Search, ShoppingBag, Heart, User, MapPin, 
  HelpCircle, Globe, ChevronDown, PackageCheck,
  Store, Menu, X, Sparkles, ShieldCheck 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PORTAL_URLS } from '../services/api';
import SunnahLogo from './SunnahLogo';

export default function Header() {
  const { 
    cartCount, 
    cartSubtotal, 
    wishlist, 
    setIsCartOpen, 
    setIsTrackingOpen, 
    setIsAuthModalOpen,
    setIsWishlistOpen,
    setIsOrderHistoryOpen,
    user, 
    logout, 
    language, 
    setLanguage, 
    t,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('all-products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs border-b border-emerald-950/5">
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#064E3B] text-xs text-emerald-100 py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-6">
            <span className="flex items-center font-medium text-emerald-200">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse mr-2"></span>
              {language === 'bn' ? 'সুন্নাহ সার্কেল • ১০০% খাঁটি, হালাল ও ইসলামিক লাইফস্টাইল মার্কেটপ্লেস' : 'Sunnah Circle • Authentic, Halal & Islamic Lifestyle Marketplace'}
            </span>
            <a 
              href={PORTAL_URLS.vendor} 
              target="_blank" 
              rel="noreferrer"
              className="hidden md:flex items-center text-emerald-200 hover:text-amber-300 transition-colors"
            >
              <Store className="w-3.5 h-3.5 mr-1" />
              {t.sellerCenter}
            </a>
            <a 
              href={PORTAL_URLS.admin} 
              target="_blank" 
              rel="noreferrer"
              className="hidden lg:flex items-center text-emerald-300/80 hover:text-white transition-colors"
            >
              সুপার অ্যাডমিন
            </a>
          </div>

          <div className="flex items-center space-x-5">
            {/* Order Tracking Button */}
            <button 
              onClick={() => setIsTrackingOpen(true)}
              className="flex items-center hover:text-amber-300 font-medium text-emerald-100 transition-colors"
            >
              <PackageCheck className="w-3.5 h-3.5 mr-1 text-amber-400" />
              {t.trackOrder}
            </button>

            {/* Language Switcher */}
            <div className="flex items-center space-x-1 border border-emerald-700/60 rounded px-1.5 py-0.5 bg-emerald-900/60">
              <Globe className="w-3 h-3 text-emerald-300" />
              <button 
                onClick={() => setLanguage('bn')}
                className={`text-[11px] font-semibold px-1.5 rounded ${language === 'bn' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-emerald-200'}`}
              >
                বাংলা
              </button>
              <span className="text-emerald-600">|</span>
              <button 
                onClick={() => setLanguage('en')}
                className={`text-[11px] font-semibold px-1.5 rounded ${language === 'en' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-emerald-200'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Brand & Search Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo: Sunnah Circle */}
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center group">
            <SunnahLogo size="md" />
          </a>
        </div>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-2xl mx-2">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-4 pr-24 py-2.5 bg-slate-50 border border-emerald-100 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-20 text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1 px-4 py-2 bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800 text-white rounded-lg text-sm font-bold flex items-center gap-1 shadow-sm transition-all active:scale-95"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">খুঁজুন</span>
            </button>
          </form>
        </div>

        {/* Action Buttons (Wishlist, User, Cart) */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* User Account */}
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-emerald-50 transition-colors"
              >
                <img 
                  src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'} 
                  alt={user.name} 
                  className="w-8 h-8 rounded-full border border-emerald-200 object-cover"
                />
                <div className="hidden lg:block text-left text-xs">
                  <p className="font-bold text-slate-800 truncate max-w-[100px]">{user.name}</p>
                  <p className="text-emerald-600 capitalize font-medium">{user.role}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs text-slate-500">আসসালামু আলাইকুম</p>
                    <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                  </div>
                  <button 
                    onClick={() => { setIsOrderHistoryOpen(true); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-emerald-50 flex items-center"
                  >
                    <PackageCheck className="w-4 h-4 mr-2 text-emerald-600" />
                    আমার অর্ডারসমূহ
                  </button>
                  <button 
                    onClick={() => { setIsTrackingOpen(true); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-emerald-50 flex items-center"
                  >
                    <PackageCheck className="w-4 h-4 mr-2 text-amber-500" />
                    লাইভ ট্র্যাকিং
                  </button>
                  <button 
                    onClick={() => { logout(); setUserDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 font-semibold"
                  >
                    {t.logout}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-700 px-3 py-2 rounded-xl hover:bg-emerald-50 border border-slate-200 transition-all"
            >
              <User className="w-4 h-4 text-emerald-600" />
              <span>{t.login}</span>
            </button>
          )}

          {/* Wishlist */}
          <div className="relative">
            <button 
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 text-slate-600 hover:text-emerald-700 rounded-full hover:bg-emerald-50 transition-colors relative"
              title="পছন্দের তালিকা (Wishlist)"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>

          {/* Cart Trigger */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 px-3 py-2 bg-gradient-to-r from-[#047857] via-[#059669] to-[#0D9488] text-white rounded-xl shadow-md hover:shadow-lg hover:from-emerald-800 hover:to-teal-800 transition-all active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2.5 -right-2.5 bg-amber-400 text-slate-950 text-[10px] font-black min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 border-2 border-white shadow-xs">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider leading-none">ব্যাগ</p>
              <p className="text-xs font-extrabold leading-tight">৳{cartSubtotal.toLocaleString()}</p>
            </div>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-emerald-700 md:hidden rounded-xl hover:bg-slate-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-out Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-4 shadow-xl">
          <div className="space-y-2 text-xs font-semibold">
            <p className="text-[10px] uppercase font-bold text-slate-400 px-2">ন্যাভিগেশন</p>
            <button
              onClick={() => { setSelectedCategory('all'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 text-slate-700 font-bold"
            >
              সকল পণ্যসমূহ
            </button>
            <button
              onClick={() => { setIsTrackingOpen(true); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 text-slate-700 flex items-center gap-2"
            >
              <PackageCheck className="w-4 h-4 text-emerald-600" />
              <span>লাইভ পার্সেল ট্র্যাকিং</span>
            </button>
            <button
              onClick={() => { setIsWishlistOpen(true); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 text-slate-700 flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-rose-500" />
              <span>পছন্দের তালিকা ({wishlist.length})</span>
            </button>
            {user && (
              <button
                onClick={() => { setIsOrderHistoryOpen(true); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 text-slate-700 flex items-center gap-2"
              >
                <PackageCheck className="w-4 h-4 text-emerald-700" />
                <span>আমার পূর্ববর্তী অর্ডারসমূহ</span>
              </button>
            )}
            <a
              href={PORTAL_URLS.vendor}
              target="_blank"
              rel="noreferrer"
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 text-emerald-800 font-bold flex items-center gap-2"
            >
              <Store className="w-4 h-4 text-emerald-600" />
              <span>মার্চেন্ট সেলার সেন্টার</span>
            </a>
            <a
              href={PORTAL_URLS.admin}
              target="_blank"
              rel="noreferrer"
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-emerald-50 text-slate-700 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>সুপার অ্যাডমিন কন্ট্রোল</span>
            </a>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">ভাষা নির্বাচন:</span>
            <div className="flex items-center space-x-1 border border-emerald-300 rounded px-2 py-0.5">
              <button 
                onClick={() => setLanguage('bn')}
                className={`text-xs font-bold px-1.5 rounded ${language === 'bn' ? 'bg-emerald-700 text-white' : 'text-slate-600'}`}
              >
                বাংলা
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`text-xs font-bold px-1.5 rounded ${language === 'en' ? 'bg-emerald-700 text-white' : 'text-slate-600'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Category Horizontal Strip */}
      <div className="bg-white border-t border-slate-100 px-4 sm:px-8 py-2 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs font-medium text-slate-600">
          <button 
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              selectedCategory === 'all' 
                ? 'bg-emerald-900 text-white font-bold' 
                : 'hover:bg-emerald-50 text-slate-700'
            }`}
          >
            {t.allProducts}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                const el = document.getElementById('all-products-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full transition-all whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white font-bold shadow-2xs'
                  : 'hover:bg-emerald-50 text-slate-700'
              }`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
