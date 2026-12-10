import React, { useState, useEffect } from 'react';
import { Settings, Percent, Truck, Phone, Mail, Save, Loader2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';

export default function SettingsTab() {
  const { settings, loadAllData, showToast } = useAdmin();

  const [commissionRate, setCommissionRate] = useState(settings?.platform_commission_rate || '10.0');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings?.platform_commission_rate !== undefined) {
      setCommissionRate(settings.platform_commission_rate);
    }
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await adminApi.updateSettings({
        platform_commission_rate: commissionRate
      });
      loadAllData();
      showToast('প্ল্যাটফর্ম গ্লোবাল সেটিংস সংরক্ষিত হয়েছে!', 'success');
    } catch (err) {
      showToast('সেটিংস সংরক্ষণ ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs">
        <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-600" />
          প্ল্যাটফর্ম গ্লোবাল সেটিংস ও কমিশন কনফিগারেশন
        </h2>
        <p className="text-xs text-slate-500">
          সুন্নাহ সার্কেল মার্কেটপ্লেসের সিস্টেম-ওয়াইড পলিসি ও রেভিনিউ রুলস
        </p>

        <form onSubmit={handleSave} className="mt-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-indigo-600" />
              ডিফল্ট প্ল্যাটফর্ম কমিশন রেট (%)
            </label>
            <input 
              type="number"
              step="0.5"
              value={commissionRate}
              onChange={(e) => setCommissionRate(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-indigo-500 font-bold text-slate-900"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              নতুন যেকোনো ভেন্ডর রেজিস্ট্রেশন করলে স্বয়ংক্রিয়ভাবে এই হারে কমিশন কর্তন হবে।
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>সেটিংস আপডেট করুন</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
