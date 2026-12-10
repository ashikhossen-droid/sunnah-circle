import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, ShieldCheck, 
  Truck, RotateCcw, CreditCard, Sparkles, Tag, CheckCircle2, Cpu
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { API_ORIGIN } from '../services/api';

const slides = [
  {
    id: 1,
    shortLabel: 'খেজুর ও ফ্রুটস',
    title: 'মদিনা শরিফের আসল ভিআইপি আজওয়া ও আম্বার খেজুর',
    subtitle: 'সরাসরি মদিনার আলিয়া অঞ্চলের বাগান থেকে সংগৃহীত খাঁটি আজওয়া, আম্বার, সুক্কারী রুতাব এবং তুরস্কের প্রাকৃতিক ত্বীন ফল।',
    cta: 'খেজুর ও ফ্রুটস দেখুন',
    badge: 'মদিনা সরাসরি আমদানি • ১০০% খাঁটি',
    categoryId: 'cat-dates',
    highlightStat: '৪৫+ ফ্রেশ কালেকশন',
    bgGradient: 'from-[#033123] via-[#064E3B] to-[#047857]',
    imgUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200'
  },
  {
    id: 2,
    shortLabel: 'সুন্নাহ স্মার্ট টেক',
    title: 'ইসলামিক স্মার্ট টেক ও ডিজিটাল সুন্নাহ গ্যাজেট ২০২৬',
    subtitle: 'OLED স্মার্ট জিকির তসবিহ রিং, ১৬জিবি ডিজিটাল কুরআন পেন, কিবলা স্মার্টওয়াচ, মুন কুরআন স্পিকার ও ওয়াইফাই আজান ক্লক।',
    cta: 'সুন্নাহ টেক এক্সপ্লোর করুন',
    badge: 'নতুন সংযোজন • কুপন: TECHSUNNAH (১৫% ছাড়)',
    categoryId: 'cat-gadgets',
    highlightStat: '৮টি স্মার্ট ইনোভেশন',
    isTech: true,
    bgGradient: 'from-[#0B132B] via-[#064E3B] to-[#0F766E]',
    imgUrl: `${API_ORIGIN}/uploads/products/islamic-smartwatch.jpg`
  },
  {
    id: 3,
    shortLabel: 'খাঁটি মধু ও তেল',
    title: 'সুন্দরবনের প্রাকৃতিক চাকের মধু ও কালোজিরা তেল',
    subtitle: 'কোল্ড-প্রেসড অর্গানিক কালোজিরা তেল, প্যালেস্টাইন অলিভ অয়েল, কুস্ত আল-হিন্দ ও পুষ্টিকর সুন্নাহ তালবিনা।',
    cta: 'মধু ও তেল কিনুন',
    badge: 'ল্যাব টেস্টেড ও প্রাকৃতিক • ১০০% খাঁটি',
    categoryId: 'cat-honey',
    highlightStat: 'কোল্ড প্রেসড পিওর',
    bgGradient: 'from-[#422006] via-[#064E3B] to-[#047857]',
    imgUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=1200'
  },
  {
    id: 4,
    shortLabel: 'এরাবিয়ান আতর',
    title: 'রয়েল দাহন আল-উদ ও অ্যালকোহলমুক্ত এরাবিয়ান আতর',
    subtitle: 'কম্বোডিয়ান আগরউড, হোয়াইট মাস্ক তাহারা, তায়েফি লাল গোলাপ ও কাশ্মীরি জাফরানের দীর্ঘস্থায়ী রাজকীয় সৌরভ।',
    cta: 'আতর কালেকশন দেখুন',
    badge: '১০০% হালাল ও অ্যালকোহলমুক্ত সুবাস',
    categoryId: 'cat-attar',
    highlightStat: '১২+ ঘন্টা স্থায়িত্ব',
    bgGradient: 'from-[#2D1600] via-[#451A03] to-[#064E3B]',
    imgUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200'
  },
  {
    id: 5,
    shortLabel: 'কুরআন ও কিতাব',
    title: 'তাজবীদ কুরআনুল কারীম ও নির্ভরযোগ্য হাদিস সম্ভার',
    subtitle: 'মদিনা প্রিন্ট কালার-কোডেড কুরআন, তাফসীরে ইবনে কাসীর, সহীহ আল-বুখারী, আর-রাহীকুল মাখতূম ও হিসনুল মুসলিম।',
    cta: 'কিতাবাত ব্রাউজ করুন',
    badge: 'সহীহ তাফসির ও হাদিস লাইব্রেরি',
    categoryId: 'cat-books',
    highlightStat: 'নির্ভরযোগ্য প্রকাশনা',
    bgGradient: 'from-[#0A192F] via-[#064E3B] to-[#1E293B]',
    imgUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200'
  },
  {
    id: 6,
    shortLabel: 'সুন্নাহ পোশাক',
    title: 'মিসরীয় গিজা কটন কাবলি পাঞ্জাবি ও সৌদি জুব্বা',
    subtitle: '১০০% পিওর হ্যান্ডলুম সুতি ফেব্রিক, ক্লাসিক আল-আসিল জুব্বা, ওমানি ডিশডাশা ও তুর্কি হাতের কাজের কুফি টুপি।',
    cta: 'পোশাক কালেকশন দেখুন',
    badge: 'মার্জিত সুন্নাহ ফ্যাশন ও ঐতিহ্য',
    categoryId: 'cat-apparel',
    highlightStat: '১০০-কাউন্ট গিজা কটন',
    bgGradient: 'from-[#0F172A] via-[#134E4A] to-[#064E3B]',
    imgUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1200'
  },
  {
    id: 7,
    shortLabel: 'জায়নামাজ ও ডেকোর',
    title: 'তুর্কি মেমরি ফোম জায়নামাজ, রেহাল ও ব্রাস ডেকোর',
    subtitle: 'নামাজে প্রশান্তির অর্থোপেডিক ভেলভেট জায়নামাজ, শীশম কাঠের খোদাইকৃত রেহাল, আকিক তসবিহ ও সৌদি অলিভ মিসওয়াক।',
    cta: 'লাইফস্টাইল পণ্য দেখুন',
    badge: 'হাদিয়া ও ঘরোয়া ইবাদত সামগ্রী',
    categoryId: 'cat-lifestyle',
    highlightStat: '২০ মিমি অর্থো-কুশন',
    bgGradient: 'from-[#1E293B] via-[#064E3B] to-[#065F46]',
    imgUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=1200'
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { categories, setSelectedCategory, setSelectedVendor, setSearchQuery, t } = useShop();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);

  const handleSlideCta = (categoryId) => {
    setSelectedCategory(categoryId || 'all');
    setSelectedVendor('all');
    setSearchQuery('');
    const el = document.getElementById('all-products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Category Sidebar (3 cols) */}
        <div className="hidden lg:flex lg:col-span-3 bg-white rounded-3xl p-3 border border-emerald-900/10 shadow-xs flex-col justify-between">
          <div>
            <div className="px-3 py-2 border-b border-emerald-50 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-emerald-700" />
                {t.categories}
              </span>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {categories.length || 7}টি বিভাগ
              </span>
            </div>

            <div className="mt-2 space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedVendor('all');
                    const grid = document.getElementById('all-products-section');
                    if (grid) grid.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-all text-left group"
                >
                  <span className="truncate">{cat.name}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Authenticity Assurance */}
          <div className="mt-3 pt-3 border-t border-emerald-50 px-3 flex items-center gap-2.5 bg-emerald-50/60 rounded-2xl p-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shadow-xs flex-shrink-0">
              ✓
            </div>
            <div>
              <p className="text-[11px] font-black text-slate-800">সুন্নাহ সার্কেল গ্যারান্টি</p>
              <p className="text-[10px] text-emerald-800 font-medium">১০০% নির্ভেজাল ও আসল পণ্য</p>
            </div>
          </div>
        </div>

        {/* 7-Slide Interactive Carousel Banner (9 cols) */}
        <div
          className="lg:col-span-9 flex flex-col gap-2.5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-lg min-h-[330px] sm:min-h-[380px] flex items-center group">
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {/* Photo Background */}
                <img 
                  src={slide.imgUrl} 
                  alt={slide.title}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200'; }}
                  className="w-full h-full object-cover" 
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-95 mix-blend-multiply`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20"></div>

                {/* Subtle Arabesque Star Vector Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FDE68A_1px,transparent_1px)] [background-size:16px_16px]"></div>

                {/* Top Right Slide Counter & Highlight Pill */}
                <div className="hidden sm:flex items-center gap-2 absolute top-5 right-6 z-20">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold text-amber-200">
                    {slide.highlightStat}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[11px] font-mono font-bold text-white border border-white/15">
                    0{idx + 1} / 0{slides.length}
                  </span>
                </div>

                {/* Slide Content */}
                <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 text-white max-w-2xl z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 backdrop-blur-md text-amber-300 text-[11px] font-bold tracking-wide w-fit mb-3 shadow-xs">
                    {slide.isTech ? <Cpu className="w-3.5 h-3.5 text-amber-300" /> : <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />}
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-2.5 drop-shadow-md">
                    {slide.title}
                  </h1>

                  <p className="text-xs sm:text-sm text-emerald-100 mb-6 line-clamp-2 leading-relaxed max-w-xl">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button 
                      onClick={() => handleSlideCta(slide.categoryId)}
                      className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all active:scale-95 flex items-center gap-2 group/btn"
                    >
                      <span>{slide.cta}</span>
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    <div className="hidden sm:flex items-center gap-2 text-[11px] text-emerald-100 bg-black/35 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-white/15">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                      <span>ক্যাশ অন ডেলিভারি ও দ্রুত শিপিং</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Carousel Arrows */}
            <button 
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur text-white flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextSlide}
              aria-label="Next Slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur text-white flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Mobile Dot Indicators */}
            <div className="sm:hidden absolute bottom-3 right-4 z-20 flex space-x-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide ? 'w-6 bg-amber-400 shadow-md' : 'w-2 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 7 Individual Named Slide Switcher Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            {slides.map((s, idx) => {
              const active = idx === currentSlide;
              return (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`px-2.5 py-2 rounded-xl text-left transition-all border flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-sm'
                      : 'bg-white text-slate-600 border-emerald-900/10 hover:bg-emerald-50 hover:text-emerald-800'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-black px-1.5 py-0.5 rounded ${
                    active ? 'bg-amber-400 text-slate-950' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-bold truncate">{s.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Trust & Guarantee Badges */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl p-3.5 border border-emerald-900/10 shadow-xs flex items-center gap-3 hover:border-emerald-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">{t.halalGuarantee}</h4>
            <p className="text-[11px] text-slate-500">সরাসরি উৎপাদক ও বিশ্বস্ত উৎস থেকে</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-emerald-900/10 shadow-xs flex items-center gap-3 hover:border-emerald-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">{t.freeDelivery}</h4>
            <p className="text-[11px] text-slate-500">৳২,০০০ বা তার বেশি অর্ডারে ফ্রি</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-emerald-900/10 shadow-xs flex items-center gap-3 hover:border-emerald-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">{t.easyReturn}</h4>
            <p className="text-[11px] text-slate-500">পণ্য অপছন্দে ১০০% ক্যাশ রিফান্ড</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-emerald-900/10 shadow-xs flex items-center gap-3 hover:border-emerald-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">{t.safePayment}</h4>
            <p className="text-[11px] text-slate-500">বিকাশ, নগদ, কার্ড ও ক্যাশ অন ডেলিভারি</p>
          </div>
        </div>
      </div>
    </div>
  );
}
