import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { Box } from 'lucide-react';

export default function AssetPage() {
  const { data: assets } = useQuery({
    queryKey: ['assets'],
    queryFn: async () => {
      const response = await api.get('/asset/list');
      return response.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Aset Tetap</h1>
        <p className="text-gray-600 mt-1">Kelola aset tetap dan depresiasi</p>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Daftar Aset</h3>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Aset</th>
                <th>Kategori</th>
                <th>Tanggal Perolehan</th>
                <th className="text-right">Nilai Perolehan</th>
                <th className="text-right">Akumulasi Depresiasi</th>
                <th className="text-right">Nilai Buku</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(assets || []).map((asset: any) => (
                <tr key={asset.id}>
                  <td className="font-medium">{asset.code}</td>
                  <td>{asset.name}</td>
                  <td>{asset.category}</td>
                  <td>{asset.acquisition_date}</td>
                  <td className="text-right">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(asset.acquisition_value)}
                  </td>
                  <td className="text-right">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(asset.accumulated_depreciation)}
                  </td>
                  <td className="text-right font-semibold">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                    }).format(asset.book_value)}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        asset.status === 'active' ? 'badge-success' : 'badge-danger'
                      }`}
                    >
                      {asset.status}
                    </span>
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
