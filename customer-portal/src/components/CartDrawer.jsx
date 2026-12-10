import React, { useState } from 'react';
import { 
  X, Trash2, ShoppingBag, ArrowRight, 
  Truck, Tag, Plus, Minus, Check 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CartDrawer() {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    coupon,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    showToast,
    setIsCheckoutOpen,
    t,
    language 
  } = useShop();

  const [inputCode, setInputCode] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const freeShippingThreshold = 2000;
  const progressToFreeShipping = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    const res = applyCoupon(inputCode);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setInputCode('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-950 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            <h2 className="text-base font-bold text-white">
              {t.cart} ({cartCount})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button 
                onClick={clearCart}
                className="text-xs text-rose-300 hover:text-white font-medium px-2 py-1"
              >
                খালি করুন
              </button>
            )}
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="bg-emerald-50/80 p-3.5 border-b border-emerald-100">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1.5">
            <span className="flex items-center gap-1.5 text-emerald-800 font-bold">
              <Truck className="w-4 h-4 text-emerald-600" />
              {amountNeededForFreeShipping === 0 
                ? (language === 'bn' ? 'অভিনন্দন! আপনি ফ্রি ডেলিভারি পেয়েছেন' : 'Congratulations! You unlocked FREE delivery') 
                : (language === 'bn' ? `আর মাত্র ৳${amountNeededForFreeShipping.toLocaleString()} যোগ করলে ফ্রি ডেলিভারি` : `Add ৳${amountNeededForFreeShipping.toLocaleString()} more for FREE delivery`)}
            </span>
            <span className="text-[11px] text-emerald-700 font-bold">{progressToFreeShipping}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-emerald-200/70 overflow-hidden">
            <div 
              className="h-full bg-emerald-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <ShoppingBag className="w-16 h-16 stroke-1 mb-3 text-slate-300" />
              <p className="text-sm font-bold text-slate-700 mb-1">আপনার শপিং ব্যাগ সম্পূর্ণ খালি!</p>
              <p className="text-xs text-slate-400 max-w-xs mb-5">
                সুন্নাহ সার্কেলের মদিনার আজওয়া খেজুর, খাঁটি মধু ও প্রিমিয়াম আতর যোগ করুন।
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-5 py-2.5 bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md hover:bg-emerald-800 transition-all"
              >
                শপিং শুরু করুন
              </button>
            </div>
          ) : (
            cart.map((item) => {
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
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200'; }}
                    className="w-20 h-20 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug">
                          {item.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-400 hover:text-rose-500 p-1"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-black text-emerald-800 mt-1">
                        ৳{price.toLocaleString()}
                      </p>
                    </div>

                    {/* Stepper & Line Total */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-extrabold text-slate-800">
                        ৳{(price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/70 space-y-3">
            {/* Coupon Code Input / Applied Badge */}
            {coupon ? (
              <div className="flex items-center justify-between p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                <div className="flex items-center gap-2 text-emerald-800 font-bold">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>কুপন কোড: <span className="font-mono">{coupon.code}</span> (-৳{couponDiscount.toLocaleString()})</span>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-xs text-rose-600 hover:text-rose-800 font-bold underline"
                >
                  বাতিল
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      value={inputCode}
                      onChange={(e) => { setInputCode(e.target.value); setCouponError(''); }}
                      placeholder="কুপন কোড (SUNNAH2026)"
                      className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 uppercase focus:border-emerald-600 outline-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={!inputCode}
                    className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50"
                  >
                    প্রয়োগ
                  </button>
                </form>
                {couponError && (
                  <p className="text-[11px] text-rose-600 mt-1 pl-1 font-medium">{couponError}</p>
                )}
              </div>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-1">
              <div className="flex justify-between">
                <span>{t.subtotal}</span>
                <span className="font-semibold text-slate-800">৳{cartSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.shipping}</span>
                <span className="font-semibold text-slate-800">
                  {shippingFee === 0 ? <span className="text-emerald-700 font-bold">ফ্রি (Free Delivery)</span> : `৳${shippingFee}`}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>কুপন ছাড় ({coupon?.code})</span>
                  <span>-৳{couponDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>{t.total}</span>
                <span className="text-emerald-800 text-base font-black">
                  ৳{cartTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>{t.checkout}</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
