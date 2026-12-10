import React, { useState } from 'react';
import { 
  Package, Plus, Search, Trash2, Edit, 
  CheckCircle, Clock, XCircle, AlertCircle, X, Loader2 
} from 'lucide-react';
import { useVendor } from '../context/VendorContext';
import { vendorApi } from '../services/api';

export default function ProductsTab() {
  const { products, categories, loadAllData, showToast } = useVendor();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // New product form
  const [formData, setFormData] = useState({
    title: '',
    category_id: categories[0]?.id || 'cat-dates',
    price: '',
    discount_price: '',
    stock: '20',
    sku: '',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1598155523122-3842334d2c17?w=800'
  });

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenEdit = (product) => {
    const images = typeof product.images === 'string' ? JSON.parse(product.images) : (product.images || []);
    setEditingProduct({
      id: product.id,
      title: product.title,
      category_id: product.category_id,
      price: product.price,
      discount_price: product.discount_price || '',
      stock: product.stock,
      sku: product.sku || '',
      description: product.description || '',
      imageUrl: images[0] || 'https://images.unsplash.com/photo-1598155523122-3842334d2c17?w=800'
    });
    setIsEditModalOpen(true);
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      showToast('অনুগ্রহ করে পণ্যের নাম এবং মূল্য প্রদান করুন।', 'error');
      return;
    }

    try {
      setSubmitting(true);
      await vendorApi.createProduct({
        title: formData.title,
        category_id: formData.category_id,
        price: Number(formData.price),
        discount_price: formData.discount_price ? Number(formData.discount_price) : null,
        stock: Number(formData.stock || 10),
        sku: formData.sku || `SKU-${Date.now().toString().slice(-4)}`,
        description: formData.description,
        images: [formData.imageUrl]
      });

      setIsAddModalOpen(false);
      setFormData({
        title: '',
        category_id: categories[0]?.id || 'cat-dates',
        price: '',
        discount_price: '',
        stock: '20',
        sku: '',
        description: '',
        imageUrl: 'https://images.unsplash.com/photo-1598155523122-3842334d2c17?w=800'
      });
      loadAllData();
      showToast('পণ্য সফলভাবে সাবমিট হয়েছে! অ্যাডমিন অনুমোদনের পর লাইভ হবে।', 'success');
    } catch (err) {
      showToast('পণ্য যোগ করতে সমস্যা হয়েছে: ' + err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.title || !editingProduct.price) {
      showToast('পণ্যের নাম ও মূল্য আবশ্যক', 'error');
      return;
    }

    try {
      setSubmitting(true);
      await vendorApi.updateProduct(editingProduct.id, {
        title: editingProduct.title,
        category_id: editingProduct.category_id,
        price: Number(editingProduct.price),
        discount_price: editingProduct.discount_price ? Number(editingProduct.discount_price) : null,
        stock: Number(editingProduct.stock || 0),
        sku: editingProduct.sku,
        description: editingProduct.description,
        images: [editingProduct.imageUrl]
      });

      setIsEditModalOpen(false);
      setEditingProduct(null);
      loadAllData();
      showToast('পণ্য সফলভাবে আপডেট করা হয়েছে!', 'success');
    } catch (err) {
      showToast('আপডেট ব্যর্থ হয়েছে: ' + err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('আপনি কি নিশ্চিত যে এই পণ্যটি মুছে ফেলতে চান?')) return;
    try {
      await vendorApi.deleteProduct(id);
      loadAllData();
      showToast('পণ্যটি সফলভাবে মুছে ফেলা হয়েছে।', 'info');
    } catch (err) {
      showToast('পণ্য মোছা সম্ভব হয়নি: ' + err.message, 'error');
    }
  };

  return (
    <div className="space-y-5">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs">
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-600" />
            পণ্য ব্যবস্থাপনা ক্যাটালগ
          </h2>
          <p className="text-xs text-slate-500">
            আপনার সকল পণ্যের তালিকা, স্টক সংখ্যা ও অনুমোদন স্ট্যাটাস
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন পণ্য আপলোড</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="পণ্য বা SKU দিয়ে খুঁজুন..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-emerald-500 shadow-2xs"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-emerald-500 shadow-2xs font-medium"
        >
          <option value="all">সকল স্ট্যাটাস (All)</option>
          <option value="approved">অনুমোদিত (Approved)</option>
          <option value="pending">অপেক্ষমাণ (Pending)</option>
          <option value="rejected">বাতিল (Rejected)</option>
        </select>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">ছবি ও শিরোনাম</th>
                <th className="py-3 px-4">ক্যাটাগরি</th>
                <th className="py-3 px-4">মূল্য (BDT)</th>
                <th className="py-3 px-4">স্টক</th>
                <th className="py-3 px-4">অনুমোদন স্ট্যাটাস</th>
                <th className="py-3 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    কোনো পণ্য পাওয়া যায়নি। নতুন পণ্য যোগ করতে উপরের বাটনে ক্লিক করুন।
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const images = typeof p.images === 'string' ? JSON.parse(p.images) : (p.images || []);
                  const img = images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200';

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={img} 
                            alt={p.title} 
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                          />
                          <div>
                            <p className="font-bold text-slate-800 line-clamp-1 max-w-xs">{p.title}</p>
                            <span className="text-[10px] text-slate-400 font-mono">SKU: {p.sku || 'N/A'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {p.category_name || p.category_id}
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-slate-900">৳{(p.discount_price || p.price).toLocaleString()}</span>
                        {p.discount_price && (
                          <span className="block text-[10px] text-slate-400 line-through">৳{p.price.toLocaleString()}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`font-semibold ${p.stock < 5 ? 'text-rose-600 font-bold' : 'text-slate-700'}`}>
                          {p.stock} টি
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          p.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                          p.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                          'bg-rose-100 text-rose-800'
                        }`}>
                          {p.status === 'approved' && <CheckCircle className="w-3 h-3 text-emerald-600" />}
                          {p.status === 'pending' && <Clock className="w-3 h-3 text-amber-600" />}
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="সম্পাদনা করুন"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div 
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 relative my-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-black text-slate-900">নতুন পণ্য যোগ করুন</h3>
                <p className="text-xs text-slate-500">তথ্য পূরণ করে সাবমিট করুন (অ্যাডমিন অনুমোদনের পর লাইভ হবে)</p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">পণ্যের শিরোনাম (Product Title)</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="যেমন: প্রিমিয়াম ওমানি হ্যান্ডমেড টুপি বা রয়েল ক্যাম্বোডিয়ান উদ"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ক্যাটাগরি</label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">SKU / মডেল কোড</label>
                  <input 
                    type="text" 
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    placeholder="যেমন: CAP-OMAN-01"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">রেগুলার মূল্য (BDT)</label>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    placeholder="850"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ডিসকাউন্ট মূল্য (BDT)</label>
                  <input 
                    type="number" 
                    value={formData.discount_price}
                    onChange={(e) => setFormData({ ...formData, discount_price: e.target.value })}
                    placeholder="750"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">স্টক পরিমাণ</label>
                  <input 
                    type="number" 
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="20"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ছবির লিঙ্ক (Image URL)</label>
                <input 
                  type="url" 
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-1598155523122-3842334d2c17?w=800"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">পণ্যের বিস্তারিত বর্ণনা</label>
                <textarea 
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="পণ্যটির বিশেষ ফিচার ও স্পেসিফিকেশন..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md disabled:opacity-50 flex items-center gap-2"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'সাবমিট করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {isEditModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div 
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 relative my-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-black text-slate-900">পণ্য তথ্য সম্পাদনা করুন</h3>
                <p className="text-xs text-slate-500">মূল্য, ডিসকাউন্ট বা স্টক পরিবর্তন করুন</p>
              </div>
              <button
                onClick={() => { setIsEditModalOpen(false); setEditingProduct(null); }}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">পণ্যের শিরোনাম</label>
                <input 
                  type="text" 
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ক্যাটাগরি</label>
                  <select
                    value={editingProduct.category_id}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category_id: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">SKU কোড</label>
                  <input 
                    type="text" 
                    value={editingProduct.sku}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">রেগুলার মূল্য (BDT)</label>
                  <input 
                    type="number" 
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ডিসকাউন্ট মূল্য (BDT)</label>
                  <input 
                    type="number" 
                    value={editingProduct.discount_price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, discount_price: e.target.value })}
                    placeholder="খালি রাখলে ছাড় থাকবে না"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">স্টক পরিমাণ</label>
                  <input 
                    type="number" 
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ছবির লিঙ্ক (Image URL)</label>
                <input 
                  type="url" 
                  value={editingProduct.imageUrl}
                  onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">পণ্যের বিস্তারিত বর্ণনা</label>
                <textarea 
                  rows="3"
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setIsEditModalOpen(false); setEditingProduct(null); }}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md disabled:opacity-50 flex items-center gap-2"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'সংরক্ষণ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
