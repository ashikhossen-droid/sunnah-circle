import React, { useState } from 'react';
import { X, User, Lock, Mail, Phone, Loader2, Sparkles, CheckCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, login, t } = useShop();

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isRegister) {
        const res = await api.register({ name, email, password, phone, role: 'customer' });
        login(res.user, res.token);
      } else {
        const res = await api.login(email, password);
        login(res.user, res.token);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const autofill = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setIsRegister(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-emerald-950/10 relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-emerald-100 flex items-center justify-between bg-emerald-950 text-white">
          <div>
            <h2 className="text-base font-black text-white">
              {isRegister ? 'সুন্নাহ সার্কেল অ্যাকাউন্ট তৈরি' : 'সুন্নাহ সার্কেলে সাইন ইন'}
            </h2>
            <p className="text-xs text-emerald-200">
              {isRegister ? 'সহজ কেনাকাটা ও দ্রুততম ট্র্যাকিং এর জন্য' : 'আপনার পছন্দ ও অর্ডার হিস্টোরি দেখতে'}
            </p>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="w-8 h-8 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Demo Fast Logins Chip Bar */}
        <div className="px-5 pt-4 bg-emerald-50/70 pb-3 border-b border-emerald-100">
          <p className="text-[11px] font-bold text-emerald-800 mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            এক-ক্লিকে টেস্ট অ্যাকাউন্ট সিলেক্ট করুন:
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => autofill('customer@sunnahcircle.com', 'customer123')}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors shadow-2xs"
            >
              🛒 গ্রাহক (Customer)
            </button>
            <button
              type="button"
              onClick={() => autofill('madinah@sunnahcircle.com', 'vendor123')}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors shadow-2xs"
            >
              🏪 ভেন্ডর (মদিনা ডেটস)
            </button>
            <button
              type="button"
              onClick={() => autofill('admin@sunnahcircle.com', 'admin123')}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors shadow-2xs"
            >
              👑 সুপার অ্যাডমিন
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          {error && (
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-xs border border-rose-100">
              {error}
            </div>
          )}

          {isRegister && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">পূর্ণ নাম</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="আপনার নাম"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:bg-white focus:border-emerald-600"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">ইমেইল ঠিকানা</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="email@example.com"
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:bg-white focus:border-emerald-600"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">ফোন নম্বর</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:bg-white focus:border-emerald-600"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:bg-white focus:border-emerald-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>{isRegister ? 'অ্যাকাউন্ট তৈরি করুন' : 'লগইন করুন'}</span>
            )}
          </button>

          <div className="text-center pt-2 text-xs text-slate-600">
            {isRegister ? 'ইতিমধ্যে অ্যাকাউন্ট আছে?' : 'সুন্নাহ সার্কেলে নতুন?'}{' '}
            <button
              type="button"
              onClick={() => { setIsRegister(!isRegister); setError(null); }}
              className="text-emerald-700 font-bold hover:underline"
            >
              {isRegister ? 'লগইন করুন' : 'নতুন অ্যাকাউন্ট খুলুন'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
