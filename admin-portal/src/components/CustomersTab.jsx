import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { 
  Users, Search, ShieldCheck, ShieldAlert, 
  ShoppingBag, Phone, Mail, MapPin, CheckCircle2, Ban, RefreshCw 
} from 'lucide-react';

export default function CustomersTab() {
  const { customers, handleCustomerStatus, loadAllData, loading } = useAdmin();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, blocked

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = 
      (c.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (c.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (c.phone || '').includes(search);
    
    if (filter === 'active') return matchesSearch && c.status === 'active';
    if (filter === 'blocked') return matchesSearch && c.status === 'blocked';
    return matchesSearch;
  });

  const totalSpentAll = customers.reduce((sum, c) => sum + (Number(c.total_spent) || 0), 0);
  const totalOrdersAll = customers.reduce((sum, c) => sum + (Number(c.total_orders) || 0), 0);
  const activeCount = customers.filter(c => c.status === 'active').length;
  const blockedCount = customers.filter(c => c.status === 'blocked').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-slate-800 flex items-center gap-2.5">
            <Users className="w-6 h-6 text-emerald-600" />
            <span>গ্রাহক ও ইউজার ব্যবস্থাপনা (Customer Management)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            সুন্নাহ সার্কেল প্ল্যাটফর্মের নিবন্ধিত ক্রেতাদের প্রোফাইল, ক্রয় ইতিহাস, লাইফটাইম স্পেন্ড এবং একাউন্ট সিকিউরিটি নিয়ন্ত্রণ।
          </p>
        </div>
        <button
          onClick={loadAllData}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>রিফ্রেশ</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">মোট নিবন্ধিত গ্রাহক</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-800">{customers.length} জন</div>
          <span className="text-[11px] text-emerald-600 font-bold">সক্রিয় একাউন্ট</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">মোট প্ল্যাটফর্ম অর্ডার</span>
            <ShoppingBag className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-800">{totalOrdersAll} টি</div>
          <span className="text-[11px] text-blue-600 font-bold">সফল ক্রয়</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">লাইফটাইম স্পেন্ড ভলিউম</span>
            <span className="text-xs font-black text-amber-600">৳</span>
          </div>
          <div className="text-2xl font-black text-emerald-600">৳{totalSpentAll.toLocaleString()}</div>
          <span className="text-[11px] text-slate-400 font-bold">গ্রাহকদের মোট ক্রয়</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold">ব্লকড / ঝুঁকিপূর্ণ</span>
            <ShieldAlert className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-black text-red-600">{blockedCount} জন</div>
          <span className="text-[11px] text-red-500 font-bold">{blockedCount > 0 ? 'নিরাপত্তা সতর্কবার্তা' : 'ঝুঁকিমুক্ত'}</span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম, ইমেইল অথবা মোবাইল নম্বর দিয়ে খুঁজুন..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'all'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            সকল গ্রাহক ({customers.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'active'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            সক্রিয় ({activeCount})
          </button>
          <button
            onClick={() => setFilter('blocked')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'blocked'
                ? 'bg-red-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            ব্লকড ({blockedCount})
          </button>
        </div>
      </div>

      {/* Customer List Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-black uppercase text-slate-500 tracking-wider">
                <th className="py-3 px-4">গ্রাহক পরিচিতি</th>
                <th className="py-3 px-4">যোগাযোগ ও ঠিকানা</th>
                <th className="py-3 px-4 text-center">অর্ডার সংখ্যা</th>
                <th className="py-3 px-4 text-right">মোট ক্রয় (BDT)</th>
                <th className="py-3 px-4 text-center">স্ট্যাটাস</th>
                <th className="py-3 px-4 text-center">নিরাপত্তা অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    কোনো গ্রাহক পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={cust.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
                          alt={cust.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <div className="font-bold text-slate-800">{cust.name}</div>
                          <div className="text-[11px] text-slate-400">ID: {cust.id}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span>{cust.email}</span>
                        </div>
                        {cust.phone && (
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{cust.phone}</span>
                          </div>
                        )}
                        {cust.address && (
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span className="truncate max-w-xs">{cust.address}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center font-black text-slate-800">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black bg-blue-50 text-blue-700 border border-blue-200">
                        {cust.total_orders || 0} টি
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <span className="font-black text-emerald-700 text-sm">
                        ৳{Number(cust.total_spent || 0).toLocaleString()}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {cust.status === 'active' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>সক্রিয়</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
                          <Ban className="w-3 h-3" />
                          <span>ব্লকড</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {cust.status === 'active' ? (
                        <button
                          onClick={() => handleCustomerStatus(cust.id, 'blocked')}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-all shadow-sm"
                          title="সন্দেহজনক কার্যক্রমের জন্য ব্লক করুন"
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>ব্লক করুন</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleCustomerStatus(cust.id, 'active')}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold transition-all shadow-sm"
                          title="গ্রাহক একাউন্ট পুনরায় সক্রিয় করুন"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>আনব্লক করুন</span>
                        </button>
                      )}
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
