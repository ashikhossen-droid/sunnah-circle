import React, { useState } from 'react';
import { 
  Wallet, CheckCircle, Clock, X, Check, 
  AlertCircle, DollarSign, Loader2 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';

export default function PayoutsTab() {
  const { payouts, loadAllData, showToast } = useAdmin();
  const [updatingId, setUpdatingId] = useState(null);

  const handleUpdatePayout = async (id, status) => {
    try {
      setUpdatingId(id);
      await adminApi.updatePayoutStatus(id, status, `অ্যাডমিন কর্তৃক ${status === 'paid' ? 'অনুমোদিত ও পেইড' : 'বাতিল'}`);
      loadAllData();
      showToast(`পেআউট আবেদন সফলভাবে '${status === 'paid' ? 'পেইড ও ক্লিয়ার' : 'বাতিল'}' করা হয়েছে!`, 'success');
    } catch (err) {
      showToast('পেআউট স্ট্যাটাস পরিবর্তন ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs">
        <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-indigo-600" />
          ভেন্ডর পেআউট ও ফান্ড ক্লিয়ারেন্স
        </h2>
        <p className="text-xs text-slate-500">
          বিক্রেতাদের উপার্জিত টাকা উত্তোলনের আবেদন যাচাই ও ব্যাংক/বিকাশ পেমেন্ট ক্লিয়ারেন্স সম্পন্ন করুন
        </p>
      </div>

      {/* Payouts Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">পেআউট আইডি</th>
                <th className="py-3 px-4">ভেন্ডর স্টোর</th>
                <th className="py-3 px-4">পরিমাণ (BDT)</th>
                <th className="py-3 px-4">পেমেন্ট গেটওয়ে ও একাউন্ট</th>
                <th className="py-3 px-4">তারিখ</th>
                <th className="py-3 px-4">বর্তমান স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">ক্লিয়ারেন্স অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payouts.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400">
                    কোনো পেআউট আবেদন পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                payouts.map((p) => {
                  const isUpdating = updatingId === p.id;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/60">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                        {p.id}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {p.store_name || p.vendor_id}
                      </td>
                      <td className="py-3.5 px-4 font-black text-emerald-600 text-sm">
                        ৳{p.amount?.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        <span className="font-bold">{p.payment_method}</span>
                        <span className="block text-[11px] text-slate-400 font-mono">{p.account_details}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">
                        {p.created_at ? new Date(p.created_at).toLocaleDateString('bn-BD') : 'আজ'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          p.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                          p.status === 'pending' ? 'bg-amber-100 text-amber-700 animate-pulse' :
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {p.status === 'paid' && <CheckCircle className="w-3 h-3 text-emerald-600" />}
                          {p.status === 'pending' && <Clock className="w-3 h-3 text-amber-600" />}
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {p.status === 'pending' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleUpdatePayout(p.id, 'paid')}
                              disabled={isUpdating}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-xs flex items-center gap-1 text-[11px] transition-all disabled:opacity-50"
                            >
                              {isUpdating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                              <span>অনুমোদন ও পেইড</span>
                            </button>
                            <button
                              onClick={() => handleUpdatePayout(p.id, 'rejected')}
                              disabled={isUpdating}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-bold rounded-lg text-[11px] transition-all disabled:opacity-50"
                            >
                              বাতিল
                            </button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">সম্পন্ন হয়েছে</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
