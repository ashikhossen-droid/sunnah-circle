import React from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import OverviewTab from './components/OverviewTab';
import ModerationTab from './components/ModerationTab';
import VendorsTab from './components/VendorsTab';
import CustomersTab from './components/CustomersTab';
import PayoutsTab from './components/PayoutsTab';
import OrdersTab from './components/OrdersTab';
import AuditLogsTab from './components/AuditLogsTab';
import SettingsTab from './components/SettingsTab';
import ToastContainer from './components/ToastContainer';
import { 
  LayoutDashboard, CheckSquare, Users, 
  Wallet, ShoppingCart, Settings, ShieldCheck, UserCheck 
} from 'lucide-react';

function AdminContent() {
  const { activeTab, setActiveTab, pendingModerationCount, pendingPayoutsCount } = useAdmin();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />

      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-6">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'moderation' && <ModerationTab />}
          {activeTab === 'vendors' && <VendorsTab />}
          {activeTab === 'customers' && <CustomersTab />}
          {activeTab === 'payouts' && <PayoutsTab />}
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'audit_logs' && <AuditLogsTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>
      </div>

      <ToastContainer />

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0F172A] text-slate-300 border-t border-slate-800 z-40 px-2 py-1.5 flex items-center justify-around shadow-lg">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-bold ${
            activeTab === 'overview' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 mb-0.5" />
          <span>ওভারভিউ</span>
        </button>

        <button
          onClick={() => setActiveTab('moderation')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-bold relative ${
            activeTab === 'moderation' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <CheckSquare className="w-4 h-4 mb-0.5" />
          <span>অনুমোদন</span>
          {pendingModerationCount > 0 && (
            <span className="absolute top-0 right-1 w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('customers')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-bold ${
            activeTab === 'customers' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <UserCheck className="w-4 h-4 mb-0.5" />
          <span>গ্রাহক</span>
        </button>

        <button
          onClick={() => setActiveTab('payouts')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-bold relative ${
            activeTab === 'payouts' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <Wallet className="w-4 h-4 mb-0.5" />
          <span>পেআউট</span>
          {pendingPayoutsCount > 0 && (
            <span className="absolute top-0 right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('audit_logs')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-bold ${
            activeTab === 'audit_logs' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <ShieldCheck className="w-4 h-4 mb-0.5" />
          <span>লগ</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <AdminContent />
    </AdminProvider>
  );
}
