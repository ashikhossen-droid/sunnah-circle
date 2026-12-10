import React, { useState, useEffect } from 'react';
import {
  Cpu, ChevronLeft, ChevronRight, ShoppingBag, Eye,
  CheckCircle2, Sparkles, Compass, Clock, Volume2, BookOpen, Watch, Smartphone
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { API_ORIGIN } from '../services/api';

const TECH_SLIDES = [
  {
    id: 'slide-zikr-ring',
    productId: 'prod-037',
    shortName: 'স্মার্ট জিকির রিং',
    tag: 'স্লাইড ০১ • ওয়্যারেবল ইবাদত টেক',
    title: 'iQibla স্মার্ট OLED জিকির তসবিহ রিং প্রো (USB-C)',
    subtitle: 'দৈনন্দিন তসবিহ ও জিকির গণনা এখন হবে সম্পূর্ণ নির্ভুল ও সহজ। ৩৩, ৬৬ ও ৯৯ সংখ্যায় মৃদু ভাইব্রেশন অ্যালার্ট ও অ্যাপ সিঙ্ক সুবিধা।',
    sunnahMatch: 'চলতি পথে ও ব্যস্ত সময়ে সুন্নাহসম্মত জিকির ও ইস্তিগফার চালু রাখার স্মার্ট সঙ্গী',
    specs: ['০.৪৯" OLED ডিসপ্লে', '৩-দিন ব্যাটারি (USB-C)', 'IP68 ওয়াটারপ্রুফ'],
    image: `${API_ORIGIN}/uploads/products/smart-zikr-ring.jpg`,
    fallbackPrice: 2450,
    fallbackOldPrice: 2950,
    accent: 'from-[#064E3B] via-[#047857] to-[#0F766E]'
  },
  {
    id: 'slide-quran-pen',
    productId: 'prod-038',
    shortName: 'ডিজিটাল কুরআন পেন',
    tag: 'স্লাইড ০২ • লার্নিং ও তিলাওয়াত টেক',
    title: 'স্মার্ট ডিজিটাল কুরআন পেন রিডার ১৬জিবি (বাংলা তাফসিরসহ)',
    subtitle: 'পবিত্র কুরআনের যেকোনো আয়াতে পেন স্পর্শ করলেই শোনা যাবে বিশ্বখ্যাত কারীগণের সুমধুর তিলাওয়াত, ওয়ার্ড-বাই-ওয়ার্ড উচ্চারণ এবং বাংলা অনুবাদ।',
    sunnahMatch: 'শিশু ও বড়দের সহীহ তাজবীদে কুরআন শিক্ষা ও দৈনন্দিন তিলাওয়াতের আধুনিক মাধ্যম',
    specs: ['১৫+ আন্তর্জাতিক কারী', 'বাংলা ও ইংরেজি অনুবাদ', '১৬জিবি মেমোরি ও স্পিকার'],
    image: `${API_ORIGIN}/uploads/products/quran-pen-reader.jpg`,
    fallbackPrice: 4450,
    fallbackOldPrice: 5200,
    accent: 'from-[#1E293B] via-[#064E3B] to-[#0D9488]'
  },
  {
    id: 'slide-smartwatch',
    productId: 'prod-039',
    shortName: 'কিবলা স্মার্টওয়াচ',
    tag: 'স্লাইড ০৩ • নামাজ ও কিবলা টাইমটেক',
    title: 'সুন্নাহ প্রো AMOLED ইসলামিক স্মার্টওয়াচ (Qibla & Azan Alert)',
    subtitle: 'বিল্ট-ইন জিপিএস কিবলা কম্পাস, ৫ ওয়াক্ত নামাজের আজান অ্যালার্ট, হিজরি ও বাংলা ক্যালেন্ডার এবং কুরআন বুকমার্কিং রিমাইন্ডার।',
    sunnahMatch: 'ভ্রমণ বা কর্মস্থলে ওয়াক্তমতো নামাজ ও সঠিক কিবলা নির্ণয়ের নিখুঁত প্রযুক্তি',
    specs: ['লাইভ কিবলা কম্পাস', 'হিজরি ও আজান নোটিফায়ার', '১৪ দিন স্ট্যান্ডবাই'],
    image: `${API_ORIGIN}/uploads/products/islamic-smartwatch.jpg`,
    fallbackPrice: 5490,
    fallbackOldPrice: 6500,
    accent: 'from-[#0F172A] via-[#134E4A] to-[#047857]'
  },
  {
    id: 'slide-moon-speaker',
    productId: 'prod-040',
    shortName: 'মুন কুরআন স্পিকার',
    tag: 'স্লাইড ০৪ • ঘরোয়া প্রশান্তি ও অডিও',
    title: 'থ্রিডি মুন লাইট টাচ ডিজিটাল কুরআন ব্লুটুথ স্পিকার ল্যাম্প',
    subtitle: 'রাতের ঘরে স্নিগ্ধ চন্দ্রালোকের পাশাপাশি সম্পূর্ণ ৩০ পারা কুরআন তিলাওয়াত, রুকিয়াহ ও সকাল-সন্ধ্যার মাসনুন দুআ। মোবাইল অ্যাপ দিয়ে সহজ নিয়ন্ত্রণ।',
    sunnahMatch: 'ঘরে প্রশান্তি, বরকত ও সুন্নাহ রুকিয়াহ তিলাওয়াতের আদর্শ পরিবেশ তৈরি করে',
    specs: ['১৬টি রিমোট কালার লাইট', 'সম্পূর্ণ কুরআন + রুকিয়াহ', 'HD অ্যাকুস্টিক সাউন্ড'],
    image: `${API_ORIGIN}/uploads/products/moon-quran-speaker.jpg`,
    fallbackPrice: 2850,
    fallbackOldPrice: 3400,
    accent: 'from-[#291704] via-[#064E3B] to-[#047857]'
  },
  {
    id: 'slide-azan-clock',
    productId: 'prod-041',
    shortName: 'স্মার্ট আজান ক্লক',
    tag: 'স্লাইড ০৫ • অটো নামাজ সময়সূচি',
    title: 'আল-ফজর স্মার্ট ওয়াইফাই ডিজিটাল আজান ডেস্ক ও ওয়াল ক্লক',
    subtitle: 'স্বয়ংক্রিয়ভাবে বাংলাদেশের সব জেলার সঠিক ওয়াক্ত অনুযায়ী মধুর আজান ধ্বনি, তাহাজ্জুদ ও সেহরি-ইফতার এলার্মসহ প্রিমিয়াম এলইডি ডিসপ্লে।',
    sunnahMatch: 'ঘর ও অফিসে জামাত ও আউয়াল ওয়াক্তে সালাত আদায়ের নির্ভরযোগ্য স্মারক',
    specs: ['অটো জিপিএস ওয়াক্ত সেট', 'মক্কা ও মদিনা আজান ধ্বনি', 'হিজরি তারিখ ও তাপমাত্রা'],
    image: `${API_ORIGIN}/uploads/products/digital-azan-clock.jpg`,
    fallbackPrice: 3650,
    fallbackOldPrice: 4300,
    accent: 'from-[#064E3B] via-[#065F46] to-[#115E59]'
  },
  {
    id: 'slide-eink-reader',
    productId: 'prod-042',
    shortName: 'ই-ইঙ্ক কিতাব রিডার',
    tag: 'স্লাইড ০৬ • ডিজিটাল তাফসির ও হাদিস',
    title: 'নূর ই-ইঙ্ক ৭.৮" ইসলামিক কুরআন ও তাফসির রিডার ট্যাবলেট',
    subtitle: 'চোখের কোনো ক্ষতি না করে আসল কাগজের অনুভূতিতে প্রিলোডেড কুরআন, বুখারী-মুসলিম, তাফসীরে ইবনে কাসীর ও আরবি-বাংলা কিতাব পড়ার ডিজিটাল পাঠাগার।',
    sunnahMatch: 'ভ্রমণ ও গবেষণায় হাজারো নির্ভরযোগ্য ইসলামিক গ্রন্থ ও কুরআন বহনের কাগজ-সদৃশ সমাধান',
    specs: ['Anti-Glare E-Ink স্ক্রিন', '১০০+ ইসলামিক কিতাব লোডেড', '৪ সপ্তাহের ব্যাটারি ব্যাকআপ'],
    image: `${API_ORIGIN}/uploads/products/eink-islamic-reader.jpg`,
    fallbackPrice: 12900,
    fallbackOldPrice: 14800,
    accent: 'from-[#1E293B] via-[#0F172A] to-[#064E3B]'
  }
];

export default function SunnahTechShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { products, addToCart, setSelectedProduct, setSelectedCategory } = useShop();

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TECH_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, [isPaused]);

  const currentSlide = TECH_SLIDES[activeIndex];
  const matchedProduct = products.find((p) => p.id === currentSlide.productId);
  const displayPrice = matchedProduct ? (matchedProduct.discount_price || matchedProduct.price) : currentSlide.fallbackPrice;
  const originalPrice = matchedProduct ? matchedProduct.price : currentSlide.fallbackOldPrice;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + TECH_SLIDES.length) % TECH_SLIDES.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % TECH_SLIDES.length);

  const handleAdd = () => {
    if (matchedProduct) {
      addToCart(matchedProduct);
    } else {
      setSelectedCategory('cat-gadgets');
      const el = document.getElementById('all-products-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInspect = () => {
    if (matchedProduct) {
      setSelectedProduct(matchedProduct);
    } else {
      setSelectedCategory('cat-gadgets');
      const el = document.getElementById('all-products-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="sunnah-tech-showcase"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-black tracking-wide uppercase mb-2 border border-emerald-200">
            <Cpu className="w-3.5 h-3.5 text-emerald-700" />
            <span>সুন্নাহ ও টেক ইনোভেশন হাব • ৬টি আলাদা স্লাইড</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            আধুনিক প্রযুক্তি, সুন্নাহর সাথে সামঞ্জস্যপূর্ণ জীবনযাপন
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            প্রতিটি স্মার্ট ইসলামিক গ্যাজেটের জন্য আলাদা স্লাইড — বিস্তারিত ফিচার, সুন্নাহ সংযোগ ও সরাসরি অর্ডার সুবিধা
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-800 bg-amber-100 border border-amber-300 px-3 py-1.5 rounded-xl">
            কুপন: <span className="font-mono font-black">TECHSUNNAH</span> (১৫% ছাড়)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              aria-label="আগের টেক স্লাইড"
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700 flex items-center justify-center shadow-2xs transition-all active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="পরবর্তী টেক স্লাইড"
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700 flex items-center justify-center shadow-2xs transition-all active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Dedicated Slide Stage */}
      <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${currentSlide.accent} text-white shadow-xl border border-emerald-500/20 p-5 sm:p-8`}>
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FDE68A_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Slide Image Frame (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'; }}
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-md text-amber-300 px-3 py-1 rounded-full text-[11px] font-bold border border-amber-300/30">
                {currentSlide.tag}
              </div>
              <div className="absolute bottom-3 right-3 bg-emerald-950/90 backdrop-blur-md text-white px-3 py-1 rounded-xl text-xs font-black border border-white/15">
                ৳{displayPrice.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Right Slide Details & Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Sunnah Tech & Smart Innovation • স্লাইড ০{activeIndex + 1} / ০{TECH_SLIDES.length}</span>
            </div>

            <h3 className="text-xl sm:text-3xl font-black tracking-tight leading-snug text-white">
              {currentSlide.title}
            </h3>

            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              {currentSlide.subtitle}
            </p>

            {/* Sunnah Alignment Callout */}
            <div className="bg-black/25 backdrop-blur-sm border border-white/15 rounded-2xl p-3.5 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-bold text-amber-300 block">সুন্নাহর সাথে সংযোগ:</span>
                <span className="text-emerald-100">{currentSlide.sunnahMatch}</span>
              </div>
            </div>

            {/* 3 Spec Badges */}
            <div className="flex flex-wrap gap-2">
              {currentSlide.specs.map((sp, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold text-white"
                >
                  ✓ {sp}
                </span>
              ))}
            </div>

            {/* Pricing & CTAs */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-black text-amber-300">
                    ৳{displayPrice.toLocaleString()}
                  </span>
                  {originalPrice > displayPrice && (
                    <span className="text-xs text-emerald-200/70 line-through">
                      ৳{originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-emerald-200">অফিশিয়াল ১ বছরের রিপ্লেসমেন্ট ওয়ারেন্টি</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleInspect}
                  className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <Eye className="w-4 h-4" />
                  <span>বিস্তারিত দেখুন</span>
                </button>
                <button
                  onClick={handleAdd}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs sm:text-sm font-black shadow-lg flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ব্যাগে যোগ করুন</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 6-Slide Interactive Thumbnail Selector */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {TECH_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                onClick={() => setActiveIndex(idx)}
                className={`p-2 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-white text-slate-900 border-amber-400 shadow-md scale-[1.02]'
                    : 'bg-black/25 text-emerald-100 border-white/10 hover:bg-white/15'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.shortName}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'; }}
                  className="w-10 h-10 rounded-xl object-cover flex-shrink-0 border border-emerald-900/10"
                />
                <div className="min-w-0">
                  <span className={`block text-[10px] font-mono font-bold ${isSelected ? 'text-emerald-700' : 'text-amber-300'}`}>
                    স্লাইড ০{idx + 1}
                  </span>
                  <span className="block text-[11px] font-bold truncate">{slide.shortName}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
