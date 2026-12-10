import React, { useState } from 'react';
import { 
  CheckSquare, Check, X, AlertCircle, Clock, 
  Store, Search, ExternalLink, Loader2 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';

export default function ModerationTab() {
  const { products, loadAllData, showToast, handleBulkApprove } = useAdmin();

  const [filter, setFilter] = useState('pending'); // default to pending so admin sees what needs approval immediately
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [bulkLoading, setBulkLoading] = useState(false);

  const filtered = products.filter(p => {
    const matchesFilter = filter === 'all' || p.status === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                          (p.store_name && p.store_name.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const onBulkApprove = async () => {
    try {
      setBulkLoading(true);
      await handleBulkApprove();
    } finally {
      setBulkLoading(false);
    }
  };

  const handleApprove = async (id, status) => {
    try {
      setUpdatingId(id);
      await adminApi.approveProduct(id, status);
      loadAllData();
      showToast(`পণ্যের স্ট্যাটাস সফলভাবে '${status === 'approved' ? 'অনুমোদিত' : 'বাতিল'}' করা হয়েছে!`, 'success');
    } catch (err) {
      showToast('অনুমোদন পরিবর্তন ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = products.filter(p => p.status === 'pending').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-indigo-600" />
            পণ্য অনুমোদন ও মডারেশন পাইপলাইন
          </h2>
          <p className="text-xs text-slate-500">
            ভেন্ডরদের সাবমিটকৃত পণ্যসমূহ পর্যালোচনা করে স্টোরফ্রন্টে প্রকাশের অনুমতি দিন
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {pendingCount > 0 && (
            <button
              onClick={onBulkApprove}
              disabled={bulkLoading}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95 disabled:opacity-50"
            >
              {bulkLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              <span>এক ক্লিকে সব অনুমোদন করুন ({pendingCount})</span>
            </button>
          )}

          {pendingCount > 0 && (
            <span className="px-3.5 py-1.5 bg-amber-500/10 text-amber-700 border border-amber-500/20 rounded-xl text-xs font-bold animate-pulse">
              ⚠️ {pendingCount} টি অপেক্ষমাণ
            </span>
          )}
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-2xs">
          <button
            onClick={() => setFilter('pending')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'pending' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            অপেক্ষমাণ (Pending - {products.filter(p => p.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'approved' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            অনুমোদিত (Approved)
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'rejected' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            বাতিল (Rejected)
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'all' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            সকল ({products.length})
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="পণ্যের শিরোনাম বা ভেন্ডর দিয়ে খুঁজুন..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-indigo-500 shadow-2xs"
          />
        </div>
      </div>

      {/* Moderation Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-3xl p-12 text-center border border-slate-200/80 text-xs text-slate-400">
            এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি।
          </div>
        ) : (
          filtered.map((prod) => {
            const images = typeof prod.images === 'string' ? JSON.parse(prod.images) : (prod.images || []);
            const img = images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400';
            const isUpdating = updatingId === prod.id;

            return (
              <div 
                key={prod.id}
                className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all"
              >
                <div className="flex gap-4">
                  <img 
                    src={img} 
                    alt={prod.title} 
                    className="w-24 h-24 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                  />
                  <div className="space-y-1 text-xs flex-1">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                        <Store className="w-3.5 h-3.5 text-slate-400" />
                        {prod.store_name || 'Vendor'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        prod.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                        prod.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                        'bg-rose-100 text-rose-800'
                      }`}>
                        {prod.status}
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                      {prod.title}
                    </h3>

                    <div className="flex items-center gap-3 pt-1 text-slate-600">
                      <span>মূল্য: <b className="text-slate-900">৳{(prod.discount_price || prod.price).toLocaleString()}</b></span>
                      <span>•</span>
                      <span>স্টক: <b>{prod.stock} পিস</b></span>
                      <span>•</span>
                      <span className="text-[10px] text-slate-400 font-mono">SKU: {prod.sku || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  {prod.description || 'কোনো বিবরণ প্রদান করা হয়নি।'}
                </p>

                {/* Moderation Action Buttons */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400">
                    আইডি: {prod.id}
                  </span>

                  <div className="flex gap-2">
                    {prod.status !== 'approved' && (
                      <button
                        onClick={() => handleApprove(prod.id, 'approved')}
                        disabled={isUpdating}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all active:scale-95 disabled:opacity-50"
                      >
                        {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                        <span>অনুমোদন করুন</span>
                      </button>
                    )}

                    {prod.status !== 'rejected' && (
                      <button
                        onClick={() => handleApprove(prod.id, 'rejected')}
                        disabled={isUpdating}
                        className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-bold text-xs rounded-xl transition-all active:scale-95 disabled:opacity-50 flex items-center gap-1.5"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>বাতিল</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
