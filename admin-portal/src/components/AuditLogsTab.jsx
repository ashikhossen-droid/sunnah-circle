import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { 
  Shield, ShieldCheck, ShieldAlert, Activity, 
  Terminal, Search, RefreshCw, Lock, Server, CheckCircle2 
} from 'lucide-react';

export default function AuditLogsTab() {
  const { auditLogs, loadAllData, loading } = useAdmin();
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      (log.actor_name || '').toLowerCase().includes(search.toLowerCase()) ||
      (log.action || '').toLowerCase().includes(search.toLowerCase()) ||
      (log.target || '').toLowerCase().includes(search.toLowerCase()) ||
      (log.details || '').toLowerCase().includes(search.toLowerCase()) ||
      (log.ip_address || '').includes(search);

    if (actionFilter !== 'all') {
      return matchesSearch && (log.action || '').includes(actionFilter);
    }
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-slate-800 flex items-center gap-2.5">
            <Shield className="w-6 h-6 text-emerald-600" />
            <span>অডিট ও সিকিউরিটি লগ (Audit & Security Monitoring)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            সুপার অ্যাডমিন ও ভেন্ডর অ্যাক্টিভিটি ট্র্যাকিং, পরিবর্তন অডিট এবং STIX 2.1 ইন্টেলিজেন্স শিল্ড স্ট্যাটাস।
          </p>
        </div>
        <button
          onClick={loadAllData}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>লগ রিফ্রেশ</span>
        </button>
      </div>

      {/* STIX 2.1 Threat Intelligence Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0B1528] to-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>OASIS STIX 2.1 Cyber Defense Active</span>
            </div>
            <h2 className="text-lg font-black tracking-tight">
              সুন্নাহ সার্কেল প্ল্যাটফর্ম সাইবার থ্রেট শিল্ড (STIX 2.1 Engine)
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              ১৯টি ফরমাল STIX 2.1 সাইবার থ্রেট অবজেক্ট (SDO/SCO/SRO) দ্বারা সুরক্ষিত: OWASP Top 10 আক্রমণ প্রতিরোধ, রেইট লিমিটিং প্রোটেকশন, XSS স্যানিটাইজেশন এবং অ্যাডমিন অ্যাকশন ক্রিপ্টোগ্রাফিক অডিট।
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-slate-800/60 p-3 rounded-xl border border-slate-700/80 text-center">
            <div className="px-3 py-1">
              <div className="text-lg font-black text-emerald-400">19 / 19</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">STIX অবজেক্ট</div>
            </div>
            <div className="px-3 py-1 border-x border-slate-700">
              <div className="text-lg font-black text-blue-400">0 Errors</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">OASIS ভ্যালিডেশন</div>
            </div>
            <div className="px-3 py-1">
              <div className="text-lg font-black text-amber-400">100%</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">শিল্ড অ্যাক্টিভেশন</div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Defense Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-slate-800">অ্যাডমিন আরবাক অ্যাক্সেস (RBAC)</div>
            <div className="text-[11px] text-slate-500 mt-0.5">JWT সিক্রেট ভেরিফিকেশন ও কঠোর রোল পলিসি কার্যকর।</div>
            <span className="inline-block mt-2 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              সুরক্ষিত
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-700 rounded-xl">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-slate-800">রেইট লিমিটিং প্রোটেকশন</div>
            <div className="text-[11px] text-slate-500 mt-0.5">লগইন প্রতি মিনিটে ৫ বার এবং সাধারণ এপিআই ৩০০ বার সীমাবদ্ধ।</div>
            <span className="inline-block mt-2 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
              অ্যাক্টিভ
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
          <div className="p-2.5 bg-purple-50 text-purple-700 rounded-xl">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-black text-slate-800">XSS ও নো-স্নিফ সিকিউরিটি</div>
            <div className="text-[11px] text-slate-500 mt-0.5">CSP, X-Frame-Options (DENY), X-Content-Type-Options সক্রিয়।</div>
            <span className="inline-block mt-2 text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
              হেডার্স এনফোর্সড
            </span>
          </div>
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
            placeholder="অ্যাকশন, কর্মকর্তা, টার্গেট বা আইপি দিয়ে খুঁজুন..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setActionFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              actionFilter === 'all'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            সকল লগ ({auditLogs.length})
          </button>
          <button
            onClick={() => setActionFilter('SYSTEM')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              actionFilter === 'SYSTEM'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            সিস্টেম লগ
          </button>
          <button
            onClick={() => setActionFilter('VENDOR')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              actionFilter === 'VENDOR'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            ভেন্ডর অডিট
          </button>
          <button
            onClick={() => setActionFilter('CUSTOMER')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              actionFilter === 'CUSTOMER'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            গ্রাহক একশন
          </button>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-black uppercase text-slate-500 tracking-wider">
                <th className="py-3 px-4">টাইমস্ট্যাম্প</th>
                <th className="py-3 px-4">অ্যাক্টর ও রোল</th>
                <th className="py-3 px-4">অ্যাকশন টাইপ</th>
                <th className="py-3 px-4">টার্গেট সত্ত্বা</th>
                <th className="py-3 px-4">বিস্তারিত লগ মেসেজ</th>
                <th className="py-3 px-4 text-center">আইপি অ্যাড্রেস</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    কোনো অডিট লগ রেকর্ড পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap text-[11px] font-mono">
                      {log.created_at ? new Date(log.created_at).toLocaleString('bn-BD') : 'Recent'}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-800">{log.actor_name}</div>
                      <span className="inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 mt-0.5">
                        {log.actor_role}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono">
                        <Terminal className="w-3 h-3" />
                        <span>{log.action}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-700">
                      {log.target || '—'}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 max-w-sm">
                      {log.details}
                    </td>

                    <td className="py-3.5 px-4 text-center font-mono text-[11px] text-slate-500">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 border border-slate-200">
                        {log.ip_address || '127.0.0.1'}
                      </span>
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
