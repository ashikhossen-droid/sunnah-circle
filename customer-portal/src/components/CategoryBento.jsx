import React from 'react';
import { Layers, ChevronRight, Sparkles, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CategoryBento() {
  const { categories, products, selectedCategory, setSelectedCategory, setSelectedVendor, t, language } = useShop();

  if (!categories || categories.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-700" />
            <span>{t.categories}</span>
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'bn' ? 'সুন্নাহ সার্কেলের ক্যাটাগরিভিত্তিক খাঁটি ও হালাল পণ্যসম্ভার' : 'Explore authenticated Halal & Sunnah lifestyle collections'}
          </p>
        </div>

        {selectedCategory !== 'all' && (
          <button
            onClick={() => setSelectedCategory('all')}
            className="text-xs text-emerald-700 hover:text-emerald-900 font-bold underline"
          >
            সকল ক্যাটাগরি দেখুন
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const catCount = products ? products.filter((p) => p.category_id === cat.id).length : (cat.product_count || 0);
          return (
            <div
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedVendor('all');
                const grid = document.getElementById('all-products-section');
                if (grid) grid.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`bg-white rounded-3xl p-3 border transition-all duration-300 cursor-pointer flex flex-col items-center text-center group relative shadow-xs hover:shadow-xl hover:-translate-y-1 ${
                isSelected 
                  ? 'border-emerald-600 ring-2 ring-emerald-500/20 shadow-md bg-emerald-50/20' 
                  : 'border-emerald-950/10 hover:border-emerald-500/40'
              }`}
            >
              {/* Image Container with Glow */}
              <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden bg-slate-50 mb-2.5 p-1 border border-emerald-100 group-hover:scale-105 group-hover:border-emerald-400/50 transition-all shadow-inner relative">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400'; }}
                  className="w-full h-full object-cover rounded-xl"
                  loading="lazy"
                />
                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] shadow-sm">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xs font-black text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-1 leading-snug">
                {cat.name}
              </h3>

              {catCount > 0 && (
                <span className="mt-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200 tabular-nums">
                  {catCount}টি পণ্য
                </span>
              )}

              {/* Micro CTA */}
              <span className="text-[10px] text-amber-700 font-bold mt-1 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                <span>ব্রাউজ করুন</span>
                <ChevronRight className="w-2.5 h-2.5" />
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
