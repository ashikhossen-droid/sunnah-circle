import React, { useState } from 'react';
import { 
  ShoppingCart, CheckCircle, Truck, Package, 
  MapPin, Phone, User, Clock, AlertCircle 
} from 'lucide-react';
import { useVendor } from '../context/VendorContext';
import { vendorApi } from '../services/api';

export default function OrdersTab() {
  const { orders, loadAllData, showToast } = useVendor();
  const [updatingId, setUpdatingId] = useState(null);

  const handleStatusChange = async (itemId, newStatus) => {
    try {
      setUpdatingId(itemId);
      await vendorApi.updateOrderItemStatus(itemId, newStatus);
      loadAllData();
      showToast(`আইটেম স্ট্যাটাস সফলভাবে '${newStatus}' আপডেট হয়েছে!`, 'success');
    } catch (err) {
      showToast('স্ট্যাটাস আপডেট ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-emerald-600" />
            অর্ডার ও ফুলফিলমেন্ট সেন্টার
          </h2>
          <p className="text-xs text-slate-500">
            গ্রাহকের অর্ডারসমূহ প্রসেস করুন ও কুরিয়ার স্ট্যাটাস আপডেট রাখুন
          </p>
        </div>
        <div className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl">
          মোট আইটেম: {orders.length}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-3.5">
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 text-xs text-slate-400">
            বর্তমানে কোনো নতুন অর্ডার নেই।
          </div>
        ) : (
          orders.map((order) => (
            <div 
              key={order.item_id || order.id}
              className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs space-y-4"
            >
              {/* Order Card Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-sm text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
                    {order.order_number}
                  </span>
                  <span className="text-xs text-slate-400">
                    তারিখ: {order.order_date || order.created_at ? new Date(order.order_date || order.created_at).toLocaleDateString('bn-BD') : 'আজ'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-semibold">ফুলফিলমেন্ট স্ট্যাটাস:</span>
                  <select
                    value={order.status}
                    disabled={updatingId === (order.item_id || order.id)}
                    onChange={(e) => handleStatusChange(order.item_id || order.id, e.target.value)}
                    className="bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-xs rounded-xl px-3 py-1.5 outline-none cursor-pointer"
                  >
                    <option value="pending">অপেক্ষমাণ (Pending)</option>
                    <option value="processing">প্রসেসিং (Processing)</option>
                    <option value="shipped">শিপড (Shipped)</option>
                    <option value="delivered">ডেলিভার্ড (Delivered)</option>
                    <option value="cancelled">বাতিল (Cancelled)</option>
                  </select>
                </div>
              </div>

              {/* Order Body */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                {/* Product Detail (7 cols) */}
                <div className="md:col-span-7 flex gap-3.5">
                  <img 
                    src={order.product_image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'} 
                    alt={order.product_title} 
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm leading-snug">
                      {order.product_title}
                    </h4>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-slate-600">
                      <span>পরিমাণ: <b>{order.quantity} টি</b></span>
                      <span>•</span>
                      <span>একক মূল্য: <b>৳{order.price?.toLocaleString()}</b></span>
                      <span>•</span>
                      <span>মোট: <b>৳{(order.total || (order.price * order.quantity)).toLocaleString()}</b></span>
                      <span>•</span>
                      <span className="text-emerald-600 font-black">নেট পাওনা: ৳{order.vendor_earnings?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Customer & Address (5 cols) */}
                <div className="md:col-span-5 bg-slate-50 p-3 rounded-2xl border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>{order.customer_name}</span>
                    <span className="font-normal text-slate-500">({order.customer_phone})</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-600 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span>{order.shipping_address}, {order.city}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
