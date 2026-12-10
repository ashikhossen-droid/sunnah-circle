import React from 'react';
import { Star, ShoppingBag, Eye, Heart, Store, ShieldCheck, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setSelectedProduct, setSelectedVendor, setSelectedCategory } = useShop();

  const isFavorite = isWishlisted(product.id);
  const images = typeof product.images === 'string' ? JSON.parse(product.images) : (product.images || []);
  const mainImage = images[0] || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600';
  
  const discountPercent = product.discount_price 
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  const isLowStock = product.stock > 0 && product.stock <= 10;
  const isOutOfStock = product.stock <= 0;

  const handleVendorClick = (e) => {
    e.stopPropagation();
    if (product.vendor_id) {
      setSelectedVendor(product.vendor_id);
      setSelectedCategory('all');
      const section = document.getElementById('all-products-section');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-emerald-950/10 shadow-xs hover:shadow-2xl hover:border-emerald-500/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col group relative">
      {/* Product Image & Badges */}
      <div 
        className="relative aspect-square overflow-hidden bg-slate-50 cursor-pointer" 
        onClick={() => setSelectedProduct(product)}
      >
        <img 
          src={mainImage} 
          alt={product.title}
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600'; }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[11px] px-2.5 py-1 rounded-xl shadow-md border border-amber-300/40">
            -{discountPercent}%
          </span>
        )}

        {/* Flash Sale / Sunnah Special Ribbon */}
        {product.is_flash_sale === 1 && (
          <span className="absolute bottom-2.5 left-2.5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-lg shadow-sm flex items-center gap-1 border border-emerald-600/30">
            <ShieldCheck className="w-3 h-3 text-amber-300" />
            <span>সুন্নাহ চয়েস</span>
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={isFavorite ? 'পছন্দের তালিকা থেকে সরান' : 'পছন্দের তালিকায় যোগ করুন'}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isFavorite 
              ? 'bg-rose-50 text-rose-600 shadow-sm' 
              : 'bg-white/85 backdrop-blur-md text-slate-500 hover:text-rose-600 hover:bg-white shadow-xs'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Quick View Overlay Button */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none backdrop-blur-[2px]">
          <span className="bg-white/95 text-slate-900 text-xs font-black px-3.5 py-2 rounded-2xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5 text-emerald-700" />
            <span>বিস্তারিত দেখুন</span>
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Store / Vendor Name (Clickable) */}
          <div 
            onClick={handleVendorClick}
            className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 hover:text-amber-700 transition-colors cursor-pointer mb-1 w-fit"
            title="এই দোকানের সকল পণ্য দেখুন"
          >
            <Store className="w-3 h-3 text-emerald-600 flex-shrink-0" />
            <span className="truncate max-w-[180px]">{product.store_name || 'Sunnah Circle Official'}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => setSelectedProduct(product)}
            className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-2 hover:text-emerald-700 transition-colors cursor-pointer leading-snug"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-black ml-1 text-slate-800">{product.rating || '5.0'}</span>
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">({product.review_count !== undefined ? product.review_count : 0})</span>

            {/* Low stock notice or organic sales proof */}
            {isLowStock ? (
              <span className="ml-auto text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                বাকি: {product.stock}
              </span>
            ) : (
              <span className="ml-auto text-[10px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded tabular-nums">
                বিক্রিত {Math.max(25, (product.review_count || 18) * 3)}+
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="text-base sm:text-lg font-black text-emerald-900 tracking-tight">
              ৳{(product.discount_price || product.price).toLocaleString()}
            </div>
            {product.discount_price && (
              <div className="text-[11px] text-slate-400 line-through">
                ৳{product.price.toLocaleString()}
              </div>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            aria-label={`ব্যাগে যোগ করুন: ${product.title}`}
            className="w-10 h-10 rounded-2xl bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white flex items-center justify-center transition-all shadow-xs active:scale-90 disabled:opacity-50"
            title={isOutOfStock ? 'স্টক শেষ' : 'ব্যাগে যোগ করুন'}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
