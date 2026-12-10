import React, { useState, useEffect } from 'react';
import { 
  X, Package, Clock, CheckCircle2, ChevronRight, 
  MapPin, Loader2, AlertCircle, ShoppingBag 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export default function OrderHistoryModal() {
  const { 
    isOrderHistoryOpen, 
    setIsOrderHistoryOpen, 
    token, 
    user, 
    openTracking,
    setIsAuthModalOpen 
  } = useShop();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOrderHistoryOpen) {
      if (token) {
        fetchOrders();
      } else {
        setIsOrderHistoryOpen(false);
        setIsAuthModalOpen(true);
      }
    }
  }, [isOrderHistoryOpen, token]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getMyOrders(token);
      setOrders(res.orders || []);
    } catch (err) {
      setError(err.message || 'অর্ডার লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  if (!isOrderHistoryOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-950/10 relative my-auto max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-emerald-100 flex items-center justify-between bg-emerald-950 text-white flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white">
                আমার পূর্ববর্তী অর্ডারসমূহ
              </h2>
              <p className="text-xs text-emerald-200">
                {user?.name} ({user?.email})
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOrderHistoryOpen(false)}
            className="w-8 h-8 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Orders List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {loading ? (
            <div className="py-16 text-center">
              <Loader2 className="w-8 h-8 text-emerald-700 animate-spin mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-semibold">আপনার অর্ডার হিস্টোরি লোড হচ্ছে...</p>
            </div>
          ) : error ? (
            <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          ) : orders.length === 0 ? (
            <div className="py-16 text-center text-slate-400">
              <ShoppingBag className="w-16 h-16 stroke-1 mx-auto mb-3 text-slate-300" />
              <h3 className="text-sm font-bold text-slate-700 mb-1">কোনো অর্ডার পাওয়া যায়নি</h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto mb-4">
                আপনি এখনও সুন্নাহ সার্কেল থেকে কোনো অর্ডার করেননি।
              </p>
              <button
                onClick={() => setIsOrderHistoryOpen(false)}
                className="px-5 py-2 bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md hover:bg-emerald-800"
              >
                কেনাকাটা শুরু করুন
              </button>
            </div>
          ) : (
            orders.map((order) => {
              const statusColor = 
                order.order_status === 'delivered' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                order.order_status === 'shipped' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                order.order_status === 'processing' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                order.order_status === 'cancelled' ? 'bg-rose-100 text-rose-800 border-rose-200' :
                'bg-slate-100 text-slate-800 border-slate-200';

              return (
                <div 
                  key={order.id} 
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:border-emerald-300 transition-all space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
                        {order.order_number}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {order.created_at ? new Date(order.created_at).toLocaleDateString('bn-BD') : ''}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${statusColor}`}>
                        {order.order_status}
                      </span>
                      <button
                        onClick={() => {
                          setIsOrderHistoryOpen(false);
                          openTracking(order.order_number);
                        }}
                        className="px-3 py-1 bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <span>ট্র্যাক করুন</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    {order.items?.map((it) => (
                      <div key={it.id} className="flex items-center justify-between text-xs gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {it.product_image && (
                            <img src={it.product_image} alt="" className="w-10 h-10 rounded-lg object-cover border border-slate-100 flex-shrink-0" />
                          )}
                          <span className="font-medium text-slate-800 truncate">{it.product_title}</span>
                          <span className="text-slate-400 text-[11px]">× {it.quantity}</span>
                        </div>
                        <span className="font-bold text-slate-900 flex-shrink-0">৳{it.total?.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>পেমেন্ট: <b className="text-slate-700">{order.payment_method} ({order.payment_status})</b></span>
                    <span className="text-sm font-black text-emerald-800">সর্বমোট: ৳{order.total?.toLocaleString()}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
