import { useState } from 'react';
import { Settings, Users, DollarSign, Shield, Database } from 'lucide-react';
import ChargeMasterSettings from '../components/admin/ChargeMasterSettings';
import AuditTrailViewer from '../components/admin/AuditTrailViewer';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'charge_master' | 'users' | 'payers' | 'permissions' | 'audit'>('charge_master');

  const tabs = [
    { id: 'charge_master', label: 'Charge Master', icon: DollarSign },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'payers', label: 'Payers', icon: Database },
    { id: 'permissions', label: 'Permissions', icon: Shield },
    { id: 'audit', label: 'Audit Trail', icon: Settings },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin & Konfigurasi</h1>
        <p className="text-gray-600 mt-1">Kelola pengaturan sistem dan master data</p>
      </div>

      <div className="card">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 rounded-lg font-medium whitespace-nowrap flex items-center transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon size={18} className="mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'charge_master' && <ChargeMasterSettings />}
      {activeTab === 'audit' && <AuditTrailViewer />}
      
      {activeTab === 'users' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Management</h3>
          <p className="text-gray-600">Kelola pengguna sistem dan role assignment</p>
        </div>
      )}
      
      {activeTab === 'payers' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payer Management</h3>
          <p className="text-gray-600">Kelola data penjamin (BPJS, Asuransi, dll)</p>
        </div>
      )}
      
      {activeTab === 'permissions' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Permission & SoD</h3>
          <p className="text-gray-600">Konfigurasi Segregation of Duties dan permission matrix</p>
        </div>
      )}
    </div>
  );
}
