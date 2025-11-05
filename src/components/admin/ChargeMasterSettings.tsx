import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function ChargeMasterSettings() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: charges } = useQuery({
    queryKey: ['charge-master', searchTerm],
    queryFn: async () => {
      const response = await api.get('/admin/charge-master', {
        params: { search: searchTerm },
      });
      return response.data;
    },
  });

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Charge Master (Tarif)</h3>
        <button className="btn btn-primary">
          <Plus size={18} className="mr-2" />
          Tambah Tarif
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Cari tarif..."
          className="input"
        />
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Layanan</th>
              <th>Kategori</th>
              <th className="text-right">Tarif</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {(charges || []).map((charge: any) => (
              <tr key={charge.id}>
                <td className="font-medium">{charge.code}</td>
                <td>{charge.name}</td>
                <td>{charge.category}</td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(charge.price)}
                </td>
                <td>
                  <span
                    className={`badge ${
                      charge.active ? 'badge-success' : 'badge-danger'
                    }`}
                  >
                    {charge.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button className="text-primary-600 hover:text-primary-700">
                      <Edit size={16} />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
