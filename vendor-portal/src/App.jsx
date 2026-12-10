import React from 'react';
import { VendorProvider, useVendor } from './context/VendorContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardTab from './components/DashboardTab';
import ProductsTab from './components/ProductsTab';
import OrdersTab from './components/OrdersTab';
import FinancesTab from './components/FinancesTab';
import SettingsTab from './components/SettingsTab';
import ToastContainer from './components/ToastContainer';
import { 
  LayoutDashboard, Package, ShoppingCart, 
  Wallet, Settings, Store 
} from 'lucide-react';

function VendorAppContent() {
  const { activeTab, setActiveTab, token } = useVendor();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-6">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'finances' && <FinancesTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>
      </div>

      <ToastContainer />

      {/* Mobile Bottom Navigation (Ergonomic Touch Targets) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 px-2 py-1.5 flex items-center justify-around shadow-lg">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold ${
            activeTab === 'dashboard' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>ড্যাশবোর্ড</span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold ${
            activeTab === 'products' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <Package className="w-5 h-5 mb-0.5" />
          <span>পণ্য</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold ${
            activeTab === 'orders' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <ShoppingCart className="w-5 h-5 mb-0.5" />
          <span>অর্ডার</span>
        </button>

        <button
          onClick={() => setActiveTab('finances')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold ${
            activeTab === 'finances' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <Wallet className="w-5 h-5 mb-0.5" />
          <span>আয়-ব্যয়</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold ${
            activeTab === 'settings' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <Settings className="w-5 h-5 mb-0.5" />
          <span>সেটিংস</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <VendorProvider>
      <VendorAppContent />
    </VendorProvider>
  );
}
