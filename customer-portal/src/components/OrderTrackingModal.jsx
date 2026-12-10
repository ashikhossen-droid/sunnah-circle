import React, { useState, useEffect } from 'react';
import { 
  X, Search, PackageCheck, Truck, CheckCircle2, 
  Clock, MapPin, AlertCircle, Loader2, Sparkles 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export default function OrderTrackingModal() {
  const { isTrackingOpen, setIsTrackingOpen, trackingOrderNumber, setTrackingOrderNumber } = useShop();

  const [orderQuery, setOrderQuery] = useState(trackingOrderNumber || 'SNC-2026-77192');
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isTrackingOpen) {
      const q = trackingOrderNumber || orderQuery || 'SNC-2026-77192';
      setOrderQuery(q);
      handleTrack(q);
    }
  }, [isTrackingOpen, trackingOrderNumber]);

  const handleTrack = async (queryToTrack) => {
    const q = queryToTrack || orderQuery;
    if (!q) return;

    try {
      setLoading(true);
      setError(null);
      const res = await api.trackOrder(q);
      setOrderData(res.order);
    } catch (err) {
      setError('অর্ডার পাওয়া যায়নি। সঠিক অর্ডার নম্বর দিন।');
      setOrderData(null);
    } finally {
      setLoading(false);
    }
  };

  if (!isTrackingOpen) return null;

  const timeline = orderData?.tracking_timeline 
    ? (typeof orderData.tracking_timeline === 'string' ? JSON.parse(orderData.tracking_timeline) : orderData.tracking_timeline)
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-950/10 relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-emerald-100 flex items-center justify-between bg-emerald-950 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">
                সুন্নাহ সার্কেল লাইভ অর্ডার ট্র্যাকিং
              </h2>
              <p className="text-xs text-emerald-200">
                পার্সেল ডেলিভারি অবস্থান ও কুরিয়ার ট্র্যাকিং হিস্টোরি
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsTrackingOpen(false)}
            className="w-8 h-8 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Search Box */}
          <div>
            <form 
              onSubmit={(e) => { e.preventDefault(); handleTrack(); }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="অর্ডার নম্বর লিখুন (যেমন: SNC-2026-77192)"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none font-mono"
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'ট্র্যাক করুন'}
              </button>
            </form>

            {/* Quick Demo Order Chips */}
            <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500">
              <span>ডেমো অর্ডার:</span>
              <button 
                type="button"
                onClick={() => { setOrderQuery('SNC-2026-77192'); handleTrack('SNC-2026-77192'); }}
                className="text-emerald-700 font-mono font-bold underline hover:text-emerald-800"
              >
                SNC-2026-77192 (Delivered)
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-xs flex items-center gap-2 border border-rose-100">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Order Details & Timeline */}
          {orderData && (
            <div className="space-y-5 pt-2">
              {/* Order Meta Card */}
              <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">অর্ডার নম্বর</span>
                  <span className="font-mono font-bold text-slate-800">{orderData.order_number}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">বর্তমান স্ট্যাটাস</span>
                  <span className="font-bold text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded-full inline-block mt-0.5">
                    {orderData.order_status}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">পেমেন্ট মেথড</span>
                  <span className="font-bold text-slate-700">{orderData.payment_method} ({orderData.payment_status})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">সর্বমোট বিল</span>
                  <span className="font-black text-emerald-800 text-sm">৳{orderData.total?.toLocaleString()}</span>
                </div>
              </div>

              {/* Step Timeline */}
              <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  ডেলিভারি ট্র্যাকিং টাইমলাইন
                </h4>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {timeline.map((step, idx) => {
                    const isLast = idx === timeline.length - 1;
                    return (
                      <div key={idx} className="relative">
                        <div className={`absolute -left-6 top-0 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center ${
                          isLast ? 'border-emerald-600 ring-4 ring-emerald-100' : 'border-emerald-500'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${isLast ? 'bg-emerald-600' : 'bg-emerald-500'}`} />
                        </div>
                        <div className="text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800">{step.status}</span>
                            <span className="text-[10px] text-slate-400">
                              {step.timestamp ? new Date(step.timestamp).toLocaleString('bn-BD') : ''}
                            </span>
                          </div>
                          <p className="text-slate-600 text-[11px] mt-0.5">{step.note}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 block">ডেলিভারি ঠিকানা:</span>
                  <span>{orderData.customer_name} ({orderData.customer_phone})</span>
                  <span className="block text-slate-500">{orderData.shipping_address}, {orderData.city}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
