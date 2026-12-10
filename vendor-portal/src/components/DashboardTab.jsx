import React from 'react';
import { 
  TrendingUp, DollarSign, Package, ShoppingCart, 
  ArrowUpRight, Clock, Plus, Store, CheckCircle 
} from 'lucide-react';
import { useVendor } from '../context/VendorContext';

export default function DashboardTab() {
  const { stats, vendor, orders, products, setActiveTab } = useVendor();

  const totalSales = stats?.total_sales || 33900;
  const netEarnings = stats?.net_earnings || 30510;
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'processing').length;
  const approvedProducts = products.filter(p => p.status === 'approved').length;
  const pendingProducts = products.filter(p => p.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-800 rounded-3xl p-6 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-bold mb-2">
            <Store className="w-3.5 h-3.5" />
            <span>সেলার কন্ট্রোল সেন্টার</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">
            স্বাগতম, {vendor?.store_name || 'Madinah Organic & Dates'}
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            আপনার অনলাইন শপের আজকের বিক্রয় বিবরণী, নতুন পেন্ডিং অর্ডার ও স্টক আপডেট মনিটর করুন।
          </p>
        </div>

        <button
          onClick={() => setActiveTab('products')}
          className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন পণ্য যোগ করুন</span>
        </button>
      </div>

      {/* 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase">মোট গ্রস বিক্রয়</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            ৳{totalSales.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> সর্বমোট বিক্রীত পণ্যের মূল্য
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase">নেট আয় (Net Earnings)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">
            ৳{netEarnings.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            ১০% প্ল্যাটফর্ম ফি কর্তন পরবর্তী নিট লাভ
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase">মোট অর্ডার</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {orders.length}
          </div>
          <div className="text-[11px] text-amber-600 font-semibold mt-1">
            {pendingOrders} টি অর্ডার ফুলফিলমেন্ট বাকি
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase">ক্যাটালগ পণ্য</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {products.length}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            {approvedProducts} অনুমোদিত • {pendingProducts} অপেক্ষমাণ
          </div>
        </div>
      </div>

      {/* Recent Orders Overview */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-black text-slate-900">সাম্প্রতিক কাস্টমার অর্ডার</h3>
            <p className="text-xs text-slate-500">আপনার শপ থেকে অর্ডারকৃত সর্বশেষ পণ্যসমূহ</p>
          </div>
          <button
            onClick={() => setActiveTab('orders')}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
          >
            সব অর্ডার দেখুন &rarr;
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            কোনো অর্ডার পাওয়া যায়নি।
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold">
                <tr>
                  <th className="py-2.5 px-3 rounded-l-xl">অর্ডার কোড</th>
                  <th className="py-2.5 px-3">পণ্য</th>
                  <th className="py-2.5 px-3">পরিমাণ</th>
                  <th className="py-2.5 px-3">মোট মূল্য</th>
                  <th className="py-2.5 px-3">নেট পাওনা</th>
                  <th className="py-2.5 px-3 rounded-r-xl">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.item_id || order.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-slate-800">
                      {order.order_number}
                    </td>
                    <td className="py-3 px-3 max-w-xs truncate font-medium text-slate-800">
                      {order.product_title}
                    </td>
                    <td className="py-3 px-3 text-slate-600">
                      {order.quantity} টি
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900">
                      ৳{(order.total || (order.price * order.quantity)).toLocaleString()}
                    </td>
                    <td className="py-3 px-3 font-bold text-emerald-600">
                      ৳{order.vendor_earnings?.toLocaleString()}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'processing' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
