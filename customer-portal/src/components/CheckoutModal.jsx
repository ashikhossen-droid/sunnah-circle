import React, { useState } from 'react';
import { 
  X, CheckCircle, ShieldCheck, MapPin, 
  CreditCard, Smartphone, Banknote, ArrowRight,
  Loader2, PackageCheck 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export default function CheckoutModal() {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    cartSubtotal, 
    shippingFee, 
    shippingCity,
    setShippingCity,
    coupon,
    couponDiscount,
    cartTotal, 
    clearCart,
    user,
    token,
    openTracking,
    showToast,
    t,
    language 
  } = useShop();

  const [formData, setFormData] = useState({
    name: user ? user.name : 'Tanvir Ahmed',
    email: user ? user.email : 'customer@sunnahcircle.com',
    phone: user ? user.phone : '01911111111',
    address: user ? (user.address || 'House 42, Road 11, Block D') : 'House 42, Road 11, Block D',
    city: shippingCity || 'Dhaka'
  });

  React.useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
        address: user.address || prev.address
      }));
    }
  }, [user]);

  const [paymentMethod, setPaymentMethod] = useState('bKash');
  const [bkashNumber, setBkashNumber] = useState('01911111111');
  const [bkashPin, setBkashPin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [formError, setFormError] = useState(null);

  if (!isCheckoutOpen) return null;

  const handleCityChange = (newCity) => {
    setFormData(prev => ({ ...prev, city: newCity }));
    setShippingCity(newCity);
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setFormError(null);
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setFormError('অনুগ্রহ করে পূর্ণ নাম, সচল মোবাইল নম্বর এবং সম্পূর্ণ ডেলিভারি ঠিকানা দিন।');
      return;
    }

    const cleanPhone = formData.phone.trim().replace(/[\s-]/g, '');
    const bdPhoneRegex = /^(?:\+88|88)?01[3-9]\d{8}$/;
    if (!bdPhoneRegex.test(cleanPhone)) {
      setFormError('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX বা 019XXXXXXXX)');
      return;
    }

    try {
      setIsSubmitting(true);
      const orderPayload = {
        customer_name: formData.name.trim(),
        customer_email: formData.email.trim(),
        customer_phone: cleanPhone,
        shipping_address: formData.address.trim(),
        city: formData.city,
        payment_method: paymentMethod,
        coupon_code: coupon ? coupon.code : null,
        coupon: coupon ? coupon.code : null,
        items: cart.map(item => ({
          product_id: item.id,
          vendor_id: item.vendor_id || 'ven-001',
          product_title: item.title,
          product_image: (typeof item.images === 'string' ? JSON.parse(item.images)[0] : item.images?.[0]) || '',
          price: item.discount_price || item.price,
          quantity: item.quantity,
          total: (item.discount_price || item.price) * item.quantity
        })),
        subtotal: cartSubtotal,
        shipping_fee: shippingFee,
        discount: couponDiscount,
        total: cartTotal
      };

      const result = await api.createOrder(orderPayload, token);
      setOrderSuccess(result.order);
      clearCart();
      showToast('জাযাকাল্লাহু খাইরান! আপনার অর্ডার সফলভাবে গ্রহণ করা হয়েছে।', 'success');
    } catch (err) {
      setFormError(err.message || 'অর্ডার সম্পন্ন করতে সমস্যা হয়েছে');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-950/10 relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-emerald-100 flex items-center justify-between bg-emerald-950 text-white">
          <div>
            <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-300" />
              {orderSuccess ? 'অর্ডার সফলভাবে নিশ্চিত হয়েছে!' : 'সুন্নাহ সার্কেল নিরাপদ চেকআউট'}
            </h2>
            <p className="text-xs text-emerald-200">
              {orderSuccess ? 'আপনার হালাল ও বরকতময় পার্সেল প্রস্তুত করা হচ্ছে' : 'এনক্রিপ্টেড ও বিশ্বস্ত পেমেন্ট গেটওয়ে'}
            </p>
          </div>
          <button
            onClick={() => {
              setIsCheckoutOpen(false);
              setOrderSuccess(null);
            }}
            className="w-8 h-8 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {orderSuccess ? (
          /* Success Screen */
          <div className="p-6 sm:p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-black text-slate-900">জাযাকাল্লাহু খাইরান! আপনার অর্ডার নিশ্চিত হয়েছে</h3>
            
            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200/80 inline-block text-left text-xs space-y-1.5 max-w-md w-full">
              <div className="flex justify-between py-1 border-b border-emerald-100">
                <span className="text-slate-500">অর্ডার নম্বর:</span>
                <span className="font-mono font-black text-emerald-800">{orderSuccess.order_number}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-100">
                <span className="text-slate-500">গ্রাহকের নাম:</span>
                <span className="font-bold text-slate-800">{orderSuccess.customer_name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-100">
                <span className="text-slate-500">পেমেন্ট মেথড:</span>
                <span className="font-bold text-slate-800">{orderSuccess.payment_method}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">সর্বমোট প্রদেয়:</span>
                <span className="font-extrabold text-emerald-800 text-sm">৳{orderSuccess.total?.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              আমাদের ভেন্ডর পার্সেল প্যাক করে কুরিয়ারে হস্তান্তর করবে। নিচের বাটন চেপে লাইভ ট্র্যাকিং দেখতে পারেন।
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  setIsCheckoutOpen(false);
                  openTracking(orderSuccess.order_number);
                  setOrderSuccess(null);
                }}
                className="flex-1 py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <PackageCheck className="w-4 h-4 text-amber-300" />
                <span>পার্সেল ট্র্যাকিং দেখুন</span>
              </button>
              <button
                onClick={() => {
                  setIsCheckoutOpen(false);
                  setOrderSuccess(null);
                }}
                className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
              >
                আরও কেনাকাটা করুন
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmitOrder} className="p-4 sm:p-6 space-y-5">
            {formError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
                <span className="font-bold">ত্রুটি:</span>
                <span>{formError}</span>
              </div>
            )}

            {/* Delivery Address */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                ১. ডেলিভারি ঠিকানা
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">পূর্ণ নাম</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">মোবাইল নম্বর</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">শহর / জেলা</label>
                  <select 
                    value={formData.city}
                    onChange={(e) => handleCityChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-600 outline-none"
                  >
                    <option value="Dhaka">ঢাকা (ডেলিভারি ৳৬০ / ৳২,০০০+ অর্ডারে ফ্রি)</option>
                    <option value="Chittagong">চট্টগ্রাম (ডেলিভারি ৳১০০ / ৳২,০০০+ অর্ডারে ফ্রি)</option>
                    <option value="Sylhet">সিলেট (ডেলিভারি ৳১০০ / ৳২,০০০+ অর্ডারে ফ্রি)</option>
                    <option value="Rajshahi">রাজশাহী (ডেলিভারি ৳১০০ / ৳২,০০০+ অর্ডারে ফ্রি)</option>
                    <option value="Khulna">খুলনা (ডেলিভারি ৳১০০ / ৳২,০০০+ অর্ডারে ফ্রি)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">ইমেইল</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-600 outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">বাসা/রোড/এলাকার পূর্ণ ঠিকানা</label>
                  <textarea 
                    rows="2"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                ২. পেমেন্ট মেথড নির্বাচন
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {/* bKash */}
                <div 
                  onClick={() => setPaymentMethod('bKash')}
                  className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center text-center ${
                    paymentMethod === 'bKash' 
                      ? 'border-[#E2136E] bg-pink-50/50' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-sm font-black text-[#E2136E]">bKash</span>
                  <span className="text-[10px] text-slate-500 mt-1">বিকাশ পেমেন্ট</span>
                </div>

                {/* Nagad */}
                <div 
                  onClick={() => setPaymentMethod('Nagad')}
                  className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center text-center ${
                    paymentMethod === 'Nagad' 
                      ? 'border-[#F7941D] bg-orange-50/50' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-sm font-black text-[#F7941D]">Nagad</span>
                  <span className="text-[10px] text-slate-500 mt-1">নগদ পেমেন্ট</span>
                </div>

                {/* Card */}
                <div 
                  onClick={() => setPaymentMethod('Card')}
                  className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center text-center ${
                    paymentMethod === 'Card' 
                      ? 'border-emerald-700 bg-emerald-50/50' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-emerald-700" />
                  <span className="text-[10px] text-slate-500 mt-1">কার্ড (Visa/MC)</span>
                </div>

                {/* COD */}
                <div 
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center text-center ${
                    paymentMethod === 'COD' 
                      ? 'border-teal-700 bg-teal-50/50' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-teal-700" />
                  <span className="text-[10px] text-slate-500 mt-1">ক্যাশ অন ডেলিভারি</span>
                </div>
              </div>

              {/* bKash Extra input */}
              {paymentMethod === 'bKash' && (
                <div className="bg-[#FFF1F6] p-3.5 rounded-2xl border border-pink-200 space-y-2 text-xs">
                  <p className="font-bold text-[#E2136E]">বিকাশ অনলাইন পেমেন্ট সিমুলেশন</p>
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="tel"
                      value={bkashNumber}
                      onChange={(e) => setBkashNumber(e.target.value)}
                      placeholder="বিকাশ ওয়ালেট নম্বর"
                      className="px-3 py-2 bg-white border border-pink-200 rounded-xl text-xs outline-none"
                    />
                    <input 
                      type="password"
                      value={bkashPin}
                      onChange={(e) => setBkashPin(e.target.value)}
                      placeholder="PIN (যেমন: 12345)"
                      className="px-3 py-2 bg-white border border-pink-200 rounded-xl text-xs outline-none"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500">
                    টেস্টিং মোড: ডেমো অর্ডারের জন্য যেকোনো পিন দিয়ে সাবমিট করতে পারেন।
                  </p>
                </div>
              )}
            </div>

            {/* Summary & Submit */}
            <div className="pt-3 border-t border-slate-200 space-y-3">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>পণ্য সাবটোটাল:</span>
                  <span className="font-semibold text-slate-800">৳{cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>ডেলিভারি চার্জ ({formData.city}):</span>
                  <span className="font-semibold text-slate-800">
                    {shippingFee === 0 ? <span className="text-emerald-700 font-bold">ফ্রি (Free Delivery)</span> : `৳${shippingFee}`}
                  </span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>কুপন ছাড় ({coupon?.code}):</span>
                    <span>-৳{couponDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-black text-slate-900 pt-1.5 border-t border-slate-200">
                  <span>সর্বমোট বিল:</span>
                  <span className="text-emerald-800 text-base">৳{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <p className="text-[11px] text-slate-500">মোট পরিশোধযোগ্য ({cart.length} টি পণ্য)</p>
                  <p className="text-xl font-black text-emerald-800">
                    ৳{cartTotal.toLocaleString()}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || cart.length === 0}
                  className="py-3 px-6 bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-900/20 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>প্রসেসিং হচ্ছে...</span>
                    </>
                  ) : (
                    <>
                      <span>অর্ডার নিশ্চিত করুন</span>
                      <ArrowRight className="w-4 h-4 text-amber-300" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
