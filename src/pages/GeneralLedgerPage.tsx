import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import GLJournalGrid from '../components/gl/GLJournalGrid';
import { Download } from 'lucide-react';

export default function GeneralLedgerPage() {
  const [period, setPeriod] = useState(new Date().toISOString().slice(0, 7));

  const { data: trialBalance } = useQuery({
    queryKey: ['trial-balance', period],
    queryFn: async () => {
      const response = await api.get('/gl/trial-balance', {
        params: { period },
      });
      return response.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">General Ledger (Buku Besar)</h1>
          <p className="text-gray-600 mt-1">Kelola jurnal dan buku besar</p>
        </div>
        <button className="btn btn-primary">
          <Download size={18} className="mr-2" />
          Export
        </button>
      </div>

      <div className="card">
        <div className="flex items-center gap-4">
          <label className="label mb-0">Periode:</label>
          <input
            type="month"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="input"
          />
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Trial Balance</h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Kode Akun</th>
                <th>Nama Akun</th>
                <th className="text-right">Debit</th>
                <th className="text-right">Kredit</th>
                <th className="text-right">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {(trialBalance?.accounts || []).map((account: any) => (
                <tr key={account.code}>
                  <td>{account.code}</td>
                  <td className="font-medium">{account.name}</td>
                  <td className="text-right">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(account.debit)}
                  </td>
                  <td className="text-right">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(account.credit)}
                  </td>
                  <td className="text-right font-semibold">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(account.balance)}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-bold">
                <td colSpan={2}>Total</td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(trialBalance?.total_debit || 0)}
                </td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(trialBalance?.total_credit || 0)}
                </td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(trialBalance?.total_balance || 0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <GLJournalGrid period={period} />
    </div>
  );
}
