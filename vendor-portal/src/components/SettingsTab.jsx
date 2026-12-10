import React, { useState } from 'react';
import { Store, Image, Phone, MapPin, Save, Loader2 } from 'lucide-react';
import { useVendor } from '../context/VendorContext';
import { vendorApi } from '../services/api';

export default function SettingsTab() {
  const { vendor, loadAllData, showToast } = useVendor();

  const [storeName, setStoreName] = useState(vendor?.store_name || '');
  const [description, setDescription] = useState(vendor?.description || '');
  const [logo, setLogo] = useState(vendor?.logo || '');
  const [banner, setBanner] = useState(vendor?.banner || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await vendorApi.updateStoreSettings({
        store_name: storeName,
        description,
        logo,
        banner
      });
      loadAllData();
      showToast('দোকানের তথ্য সফলভাবে আপডেট করা হয়েছে!', 'success');
    } catch (err) {
      showToast('আপডেট ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs">
        <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <Store className="w-5 h-5 text-emerald-600" />
          দোকান প্রোফাইল সেটিংস
        </h2>
        <p className="text-xs text-slate-500">
          আপনার মার্চেন্ট ব্র্যান্ডিং, লোগো ও বর্ণনা কনফিগার করুন
        </p>

        <form onSubmit={handleSave} className="mt-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">দোকানের নাম (Store Name)</label>
            <input 
              type="text" 
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500 font-bold"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">দোকানের পরিচিতি / বিবরণ (Store Bio)</label>
            <textarea 
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">দোকানের লোগো URL</label>
              <input 
                type="url" 
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
              />
              {logo && (
                <img src={logo} alt="Logo" className="w-12 h-12 rounded-xl object-cover mt-2 border border-slate-200" />
              )}
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">দোকানের ব্যানার URL</label>
              <input 
                type="url" 
                value={banner}
                onChange={(e) => setBanner(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
              />
              {banner && (
                <img src={banner} alt="Banner" className="w-full h-12 rounded-xl object-cover mt-2 border border-slate-200" />
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>সেটিংস সংরক্ষণ করুন</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
