import React, { useState } from 'react';
import { 
  Wallet, DollarSign, ArrowDownRight, Clock, 
  CheckCircle, Plus, X, Loader2, AlertCircle 
} from 'lucide-react';
import { useVendor } from '../context/VendorContext';
import { vendorApi } from '../services/api';

export default function FinancesTab() {
  const { vendor, payouts, stats, loadAllData, showToast } = useVendor();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [amount, setAmount] = useState('5000');
  const [method, setMethod] = useState('bKash Merchant');
  const [account, setAccount] = useState('01811111111');
  const [note, setNote] = useState('সাপ্তাহিক বিক্রয় উত্তোলন');

  const handleRequestPayout = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      showToast('সঠিক উত্তোলনের পরিমাণ লিখুন।', 'error');
      return;
    }
    if (Number(amount) > (vendor?.balance || 0)) {
      showToast('উত্তোলনের পরিমাণ বর্তমান ব্যালেন্সের চেয়ে বেশি হতে পারবে না।', 'error');
      return;
    }

    try {
      setSubmitting(true);
      await vendorApi.requestPayout(amount, method, account, note);
      setIsModalOpen(false);
      loadAllData();
      showToast('পেআউট রিকোয়েস্ট সফলভাবে সাবমিট হয়েছে! অ্যাডমিন ক্লিয়ারেন্সের পর একাউন্টে টাকা পৌঁছাবে।', 'success');
    } catch (err) {
      showToast('পেআউট রিকোয়েস্ট ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Balance Overview Card */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-emerald-300 flex items-center gap-1.5 mb-1">
            <Wallet className="w-4 h-4" />
            বর্তমান উত্তোলনযোগ্য ব্যালেন্স
          </span>
          <div className="text-3xl sm:text-4xl font-black tracking-tight">
            ৳{(vendor?.balance || 0).toLocaleString()}
          </div>
          <p className="text-xs text-slate-300 mt-2 max-w-md">
            সুন্নাহ সার্কেল প্ল্যাটফর্ম কমিশন ({vendor?.commission_rate || 10}%) বাদ দিয়ে আপনার নিট বিক্রয় আয়।
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all active:scale-95 flex items-center gap-2"
        >
          <ArrowDownRight className="w-4 h-4" />
          <span>টাকা উত্তোলন রিকোয়েস্ট</span>
        </button>
      </div>

      {/* Payout History Table */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
        <div>
          <h3 className="text-sm font-black text-slate-900">উত্তোলন হিস্টোরি ও ট্রানজাকশন</h3>
          <p className="text-xs text-slate-500">পূর্ববর্তী সকল পেআউট আবেদন ও পেমেন্ট ক্লিয়ারেন্স তালিকা</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">আইডি</th>
                <th className="py-3 px-4">তারিখ</th>
                <th className="py-3 px-4">পরিমাণ (BDT)</th>
                <th className="py-3 px-4">মেথড ও অ্যাকাউন্ট</th>
                <th className="py-3 px-4">নোট</th>
                <th className="py-3 px-4 text-right">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payouts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    কোনো পেআউট রেকর্ড পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                payouts.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      {pay.id}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {pay.created_at ? new Date(pay.created_at).toLocaleDateString('bn-BD') : 'আজ'}
                    </td>
                    <td className="py-3 px-4 font-black text-emerald-600 text-sm">
                      ৳{pay.amount?.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      <span className="font-bold">{pay.payment_method}</span>
                      <span className="block text-[11px] text-slate-400">{pay.account_details}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 max-w-xs truncate">
                      {pay.note || 'উত্তোলন'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        pay.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                        pay.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                        pay.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        'bg-rose-100 text-rose-700'
                      }`}>
                        {pay.status === 'paid' && <CheckCircle className="w-3 h-3 text-emerald-600" />}
                        {pay.status === 'pending' && <Clock className="w-3 h-3 text-amber-600" />}
                        {pay.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payout Request Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div 
            className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 relative my-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-black text-slate-900">টাকা উত্তোলন রিকোয়েস্ট</h3>
                <p className="text-xs text-slate-500">আপনার মার্চেন্ট ওয়ালেটের টাকা ব্যাংক বা বিকাশে নিন</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRequestPayout} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">উত্তোলনের পরিমাণ (BDT)</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  max={vendor?.balance || 0}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500 font-black text-emerald-600 text-base"
                />
                <span className="text-[10px] text-slate-400">
                  সর্বোচ্চ উত্তোলনযোগ্য: ৳{(vendor?.balance || 0).toLocaleString()}
                </span>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">পেমেন্ট মেথড</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500 font-medium"
                >
                  <option value="bKash Merchant">বিকাশ মার্চেন্ট (bKash Merchant)</option>
                  <option value="Nagad">নগদ (Nagad)</option>
                  <option value="Bank Transfer">ব্যাংক ট্রান্সফার (Bank Transfer)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">অ্যাকাউন্ট / ওয়ালেট নম্বর</label>
                <input 
                  type="text" 
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  required
                  placeholder="01XXXXXXXXX বা ব্যাংক একাউন্ট বিবরণ"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">নোট (ঐচ্ছিক)</label>
                <input 
                  type="text" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="রেফারেন্স নোট"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md disabled:opacity-50 flex items-center gap-2"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'রিকোয়েস্ট পাঠান'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
