import React, { useState, useEffect } from 'react';
import { Sparkles, Clock, Zap, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from './ProductCard';

export default function FlashDeals() {
  const { flashDeals, t, language } = useShop();

  const [timeLeft, setTimeLeft] = useState({
    hours: 18,
    minutes: 42,
    seconds: 15
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNum = (n) => String(n).padStart(2, '0');

  if (!flashDeals || flashDeals.length === 0) return null;

  return (
    <section id="flash-deals-section" className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
      <div className="bg-gradient-to-r from-emerald-50/80 via-white to-amber-50/60 rounded-3xl p-5 sm:p-7 border border-emerald-900/10 shadow-xs">
        {/* Flash Sale Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 border-b border-emerald-100 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-700 to-teal-600 flex items-center justify-center text-amber-300 shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {t.flashDeals}
                </h2>
                <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                  বরকতময় অফার
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {language === 'bn' ? 'মদিনার খাঁটি আজওয়া খেজুর, খাঁটি মধু ও প্রিমিয়াম আতরে বিশেষ ছাড়' : 'Limited stock Sunnah deals on Ajwa dates, pure honey and Arabian oud'}
              </p>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-emerald-200/80 shadow-xs">
            <div className="flex items-center text-slate-600 text-xs font-semibold mr-1">
              <Clock className="w-4 h-4 text-emerald-700 mr-1.5" />
              <span>{t.endingIn}:</span>
            </div>
            <div className="flex items-center space-x-1.5 font-black text-xs text-white">
              <span className="w-7 h-7 rounded-lg bg-emerald-900 flex items-center justify-center shadow-inner">
                {formatNum(timeLeft.hours)}
              </span>
              <span className="text-slate-800 font-bold">:</span>
              <span className="w-7 h-7 rounded-lg bg-emerald-900 flex items-center justify-center shadow-inner">
                {formatNum(timeLeft.minutes)}
              </span>
              <span className="text-slate-800 font-bold">:</span>
              <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shadow-inner animate-pulse">
                {formatNum(timeLeft.seconds)}
              </span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {flashDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
