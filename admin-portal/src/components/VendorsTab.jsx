import React, { useState } from 'react';
import { 
  Users, Store, CheckCircle, Ban, 
  Percent, Phone, Mail, MapPin, Save, Loader2 
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { adminApi } from '../services/api';

export default function VendorsTab() {
  const { vendors, loadAllData, showToast } = useAdmin();
  const [editingRates, setEditingRates] = useState({});
  const [savingId, setSavingId] = useState(null);

  const handleRateChange = (id, val) => {
    setEditingRates({ ...editingRates, [id]: val });
  };

  const handleUpdate = async (vendor, newStatus = null) => {
    try {
      setSavingId(vendor.id);
      const rateToSet = editingRates[vendor.id] !== undefined ? Number(editingRates[vendor.id]) : vendor.commission_rate;
      const statusToSet = newStatus || vendor.status;

      await adminApi.updateVendorStatus(vendor.id, statusToSet, rateToSet);
      loadAllData();
      showToast(`ভেন্ডর (${vendor.store_name}) সফলভাবে আপডেট হয়েছে!`, 'success');
    } catch (err) {
      showToast('ভেন্ডর আপডেট ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs">
        <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-600" />
          ভেন্ডর মার্চেন্ট অ্যাডমিনিস্ট্রেশন
        </h2>
        <p className="text-xs text-slate-500">
          মার্কেটপ্লেসের বিক্রেতাদের কমিশন রেট নির্ধারণ, স্টোর অনুমোদন ও অ্যাক্টিভেশন ম্যানেজমেন্ট
        </p>
      </div>

      {/* Vendors Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vendors.map((v) => {
          const currentRate = editingRates[v.id] !== undefined ? editingRates[v.id] : v.commission_rate;
          const isSaving = savingId === v.id;

          return (
            <div 
              key={v.id}
              className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Store Branding */}
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <img 
                    src={v.logo || 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=100'} 
                    alt={v.store_name} 
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">
                      {v.store_name}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-mono">আইডি: {v.id}</span>
                  </div>
                </div>

                {/* Manager Info */}
                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{v.email || v.owner_email || 'vendor@sunnahcircle.com'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{v.phone || v.owner_phone || '+880 1XXXXXXXXX'}</span>
                  </div>
                  <div className="flex items-start gap-2 text-[11px] text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-1">{v.address || 'Dhaka, Bangladesh'}</span>
                  </div>
                </div>

                {/* Balance & Status */}
                <div className="mt-4 p-3 bg-slate-50 rounded-2xl border border-slate-200/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-400">বর্তমান ব্যালেন্স</span>
                    <span className="font-black text-emerald-600 text-sm">৳{(v.balance || 0).toLocaleString()}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    v.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {v.status}
                  </span>
                </div>

                {/* Commission Rate Control */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 text-indigo-600" /> কমিশন রেট:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <input 
                      type="number"
                      step="0.5"
                      value={currentRate}
                      onChange={(e) => handleRateChange(v.id, e.target.value)}
                      className="w-16 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-right outline-none focus:bg-white focus:border-indigo-500"
                    />
                    <span className="text-xs font-bold text-slate-600">%</span>
                    <button
                      onClick={() => handleUpdate(v)}
                      disabled={isSaving}
                      className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg transition-colors ml-1"
                      title="Save rate"
                    >
                      {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Status Toggle Action */}
              <div className="pt-2">
                {v.status === 'approved' ? (
                  <button
                    onClick={() => handleUpdate(v, 'suspended')}
                    disabled={isSaving}
                    className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span>দোকান সাসপেন্ড করুন</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleUpdate(v, 'approved')}
                    disabled={isSaving}
                    className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors disabled:opacity-50"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>দোকান পুনরায় সক্রিয় করুন</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
