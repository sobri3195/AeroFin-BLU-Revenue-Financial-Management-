import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  ClipboardCheck,
  TrendingUp,
  Wallet,
  BookOpen,
  Box,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['all'] },
  { name: 'Billing', href: '/billing', icon: FileText, roles: ['billing_officer', 'admin', 'finance_manager'] },
  { name: 'Payment', href: '/payment', icon: CreditCard, roles: ['cashier', 'admin', 'finance_manager'] },
  { name: 'Claims', href: '/claims', icon: ClipboardCheck, roles: ['coder', 'claim_officer', 'admin', 'finance_manager'] },
  { name: 'AR/AP', href: '/ar-ap', icon: TrendingUp, roles: ['accountant', 'admin', 'finance_manager'] },
  { name: 'Budget', href: '/budget', icon: Wallet, roles: ['accountant', 'admin', 'finance_manager'] },
  { name: 'General Ledger', href: '/gl', icon: BookOpen, roles: ['accountant', 'admin', 'finance_manager', 'auditor'] },
  { name: 'Assets', href: '/asset', icon: Box, roles: ['accountant', 'admin', 'finance_manager'] },
  { name: 'PNBP', href: '/pnbp', icon: Receipt, roles: ['accountant', 'admin', 'finance_manager'] },
  { name: 'Reports', href: '/reports', icon: BarChart3, roles: ['all'] },
  { name: 'Admin', href: '/admin', icon: Settings, roles: ['admin'] },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const location = useLocation();

  const hasAccess = (allowedRoles: string[]) => {
    if (allowedRoles.includes('all')) return true;
    return user && allowedRoles.includes(user.role);
  };

  const filteredNavigation = navigation.filter((item) => hasAccess(item.roles));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="lg:hidden">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary-600">AeroFin BLU</h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40 transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-primary-600">AeroFin BLU</h1>
            <p className="text-sm text-gray-600 mt-1">Financial Management</p>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {filteredNavigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} className="mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role.replace('_', ' ')}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={20} className="mr-3" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="lg:ml-64 min-h-screen">
        <div className="pt-16 lg:pt-0">
          {children}
        </div>
      </main>
    </div>
  );
}
