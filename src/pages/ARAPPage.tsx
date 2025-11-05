import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function ARAPPage() {
  const [activeTab, setActiveTab] = useState<'ar' | 'ap'>('ar');

  const { data: arData } = useQuery({
    queryKey: ['ar-summary'],
    queryFn: async () => {
      const response = await api.get('/ar/summary');
      return response.data;
    },
    enabled: activeTab === 'ar',
  });

  const { data: apData } = useQuery({
    queryKey: ['ap-summary'],
    queryFn: async () => {
      const response = await api.get('/ap/summary');
      return response.data;
    },
    enabled: activeTab === 'ap',
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Piutang & Utang (AR/AP)</h1>
        <p className="text-gray-600 mt-1">Kelola piutang dan utang rumah sakit</p>
      </div>

      <div className="card">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('ar')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'ar'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <TrendingUp size={20} className="inline mr-2" />
            Accounts Receivable (AR)
          </button>
          <button
            onClick={() => setActiveTab('ap')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'ap'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <TrendingDown size={20} className="inline mr-2" />
            Accounts Payable (AP)
          </button>
        </div>
      </div>

      {activeTab === 'ar' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Piutang</h3>
            <p className="text-3xl font-bold text-primary-600">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(arData?.total || 0)}
            </p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Current (0-30)</h3>
            <p className="text-3xl font-bold text-green-600">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(arData?.current || 0)}
            </p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Overdue (&gt;90)</h3>
            <p className="text-3xl font-bold text-red-600">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(arData?.overdue || 0)}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Utang</h3>
            <p className="text-3xl font-bold text-primary-600">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(apData?.total || 0)}
            </p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Jatuh Tempo</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(apData?.due || 0)}
            </p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Overdue</h3>
            <p className="text-3xl font-bold text-red-600">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(apData?.overdue || 0)}
            </p>
          </div>
        </div>
      )}

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {activeTab === 'ar' ? 'Daftar Piutang' : 'Daftar Utang'}
        </h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>{activeTab === 'ar' ? 'Penjamin' : 'Vendor'}</th>
                <th>Invoice No.</th>
                <th>Tanggal</th>
                <th>Jatuh Tempo</th>
                <th className="text-right">Jumlah</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {((activeTab === 'ar' ? arData?.items : apData?.items) || []).map((item: any) => (
                <tr key={item.id}>
                  <td className="font-medium">{item.name}</td>
                  <td>{item.invoice_number}</td>
                  <td>{item.date}</td>
                  <td>{item.due_date}</td>
                  <td className="text-right font-semibold">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(item.amount)}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        item.status === 'current'
                          ? 'badge-success'
                          : item.status === 'due'
                          ? 'badge-warning'
                          : 'badge-danger'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button className="text-primary-600 text-sm hover:underline">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
