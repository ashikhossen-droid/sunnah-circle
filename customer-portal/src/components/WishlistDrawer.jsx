import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function WishlistDrawer() {
  const { 
    isWishlistOpen, 
    setIsWishlistOpen, 
    wishlist, 
    toggleWishlist, 
    addToCart,
    setSelectedProduct,
    language 
  } = useShop();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-950 text-white">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
            <h2 className="text-base font-bold text-white">
              পছন্দের তালিকা ({wishlist.length})
            </h2>
          </div>
          <button
            onClick={() => setIsWishlistOpen(false)}
            className="w-8 h-8 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <Heart className="w-16 h-16 stroke-1 mb-3 text-slate-300" />
              <p className="text-sm font-bold text-slate-700 mb-1">পছন্দের তালিকা সম্পূর্ণ খালি!</p>
              <p className="text-xs text-slate-400 max-w-xs mb-5">
                যেকোনো পণ্যের হার্ট আইকনে ক্লিক করে পরবর্তীতে কেনার জন্য সংরক্ষণ করে রাখুন।
              </p>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="px-5 py-2.5 bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md hover:bg-emerald-800 transition-all"
              >
                পণ্য ব্রাউজ করুন
              </button>
            </div>
          ) : (
            wishlist.map((item) => {
              const images = typeof item.images === 'string' ? JSON.parse(item.images) : (item.images || []);
              const image = images[0] || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200';
              const price = item.discount_price || item.price;

              return (
                <div 
                  key={item.id}
                  className="flex gap-3 bg-white p-3 rounded-2xl border border-emerald-950/10 shadow-xs hover:border-emerald-300 transition-colors"
                >
                  <img 
                    src={image} 
                    alt={item.title} 
                    className="w-20 h-20 rounded-xl object-cover border border-slate-100 flex-shrink-0 cursor-pointer"
                    onClick={() => {
                      setSelectedProduct(item);
                      setIsWishlistOpen(false);
                    }}
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 
                          onClick={() => {
                            setSelectedProduct(item);
                            setIsWishlistOpen(false);
                          }}
                          className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug cursor-pointer hover:text-emerald-700"
                        >
                          {item.title}
                        </h4>
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="text-slate-400 hover:text-rose-500 p-1"
                          title="সরান"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-black text-emerald-800 mt-1">
                        ৳{price.toLocaleString()}
                        {item.discount_price && (
                          <span className="text-[10px] text-slate-400 line-through ml-1.5 font-normal">
                            ৳{item.price.toLocaleString()}
                          </span>
                        )}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(item);
                        toggleWishlist(item);
                      }}
                      className="mt-2 py-1.5 px-3 bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 self-start"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ব্যাগে যোগ করুন</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex gap-2">
            <button
              onClick={() => {
                wishlist.forEach(p => addToCart(p));
                setIsWishlistOpen(false);
              }}
              className="flex-1 py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>সবগুলো ব্যাগে যোগ করুন</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
