import React, { useState } from 'react';
import { ShoppingCart, MapPin, Search, Loader2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';

export default function OrdersTab() {
  const { orders, loadAllData, showToast } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  const filtered = orders.filter(o => {
    const matchesStatus = statusFilter === 'all' || o.order_status === statusFilter;
    const matchesSearch = 
      o.order_number.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      (o.customer_phone && o.customer_phone.includes(search));
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      await adminApi.updateOrderStatus(orderId, newStatus);
      loadAllData();
      showToast(`অর্ডার স্ট্যাটাস সফলভাবে '${newStatus}' এ পরিবর্তন হয়েছে!`, 'success');
    } catch (err) {
      showToast('অর্ডার স্ট্যাটাস আপডেট ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.order_status === 'pending').length,
    processing: orders.filter(o => o.order_status === 'processing').length,
    shipped: orders.filter(o => o.order_status === 'shipped').length,
    delivered: orders.filter(o => o.order_status === 'delivered').length,
    cancelled: orders.filter(o => o.order_status === 'cancelled').length,
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-indigo-600" />
            প্ল্যাটফর্ম মাস্টার অর্ডার ম্যানেজমেন্ট
          </h2>
          <p className="text-xs text-slate-500">
            সমগ্র মার্কেটপ্লেসের সকল গ্রাহকের সক্রিয় ও সমাপ্ত অর্ডারসমূহ
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="অর্ডার নং বা নাম..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { key: 'all', label: 'সকল অর্ডার' },
          { key: 'pending', label: 'পেন্ডিং' },
          { key: 'processing', label: 'প্রসেসিং' },
          { key: 'shipped', label: 'শিপড' },
          { key: 'delivered', label: 'ডেলিভার্ড' },
          { key: 'cancelled', label: 'বাতিল' },
        ].map((tab) => {
          const isActive = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isActive 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200/80'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-md text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                {statusCounts[tab.key] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">অর্ডার কোড</th>
                <th className="py-3 px-4">গ্রাহকের নাম ও ফোন</th>
                <th className="py-3 px-4">ডেলিভারি ঠিকানা</th>
                <th className="py-3 px-4">পেমেন্ট মেথড</th>
                <th className="py-3 px-4">মোট বিল (BDT)</th>
                <th className="py-3 px-4 text-right">স্ট্যাটাস ও কন্ট্রোল</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    কোনো অর্ডার পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filtered.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      {o.order_number}
                      <span className="block text-[10px] text-slate-400 font-normal">
                        {o.created_at ? new Date(o.created_at).toLocaleDateString('bn-BD') : 'আজ'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800">
                      {o.customer_name}
                      <span className="block text-[11px] text-slate-500 font-mono">{o.customer_phone}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{o.shipping_address}, {o.city}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-700">{o.payment_method}</span>
                      <span className={`block text-[10px] font-bold uppercase ${o.payment_status === 'paid' ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {o.payment_status}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-black text-emerald-700 text-sm">
                      ৳{o.total?.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <select
                        value={o.order_status}
                        disabled={updatingId === o.id}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        className="bg-slate-100 border border-slate-300 font-bold text-xs rounded-xl px-2.5 py-1 outline-none cursor-pointer focus:border-indigo-500"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
