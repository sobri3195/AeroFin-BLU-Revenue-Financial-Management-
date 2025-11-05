import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PNBPSummary from '../components/pnbp/PNBPSummary';
import { Download } from 'lucide-react';

export default function PNBPPage() {
  const [period, setPeriod] = useState(new Date().toISOString().slice(0, 7));

  const { data: pnbpData } = useQuery({
    queryKey: ['pnbp-summary', period],
    queryFn: async () => {
      const response = await api.get('/pnbp/summary', {
        params: { period },
      });
      return response.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">PNBP</h1>
          <p className="text-gray-600 mt-1">Penerimaan Negara Bukan Pajak</p>
        </div>
        <button className="btn btn-primary">
          <Download size={18} className="mr-2" />
          Export Laporan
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Penerimaan</h3>
          <p className="text-3xl font-bold text-primary-600">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
            }).format(pnbpData?.total_receipt || 0)}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Sudah Disetor</h3>
          <p className="text-3xl font-bold text-green-600">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
            }).format(pnbpData?.remitted || 0)}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Belum Disetor</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
            }).format(pnbpData?.pending || 0)}
          </p>
        </div>
      </div>

      <PNBPSummary period={period} />
    </div>
  );
}
