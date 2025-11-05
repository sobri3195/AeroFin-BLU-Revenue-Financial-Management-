import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';

interface PNBPSummaryProps {
  period: string;
}

export default function PNBPSummary({ period }: PNBPSummaryProps) {
  const { data: transactions } = useQuery({
    queryKey: ['pnbp-transactions', period],
    queryFn: async () => {
      const response = await api.get('/pnbp/transactions', {
        params: { period },
      });
      return response.data;
    },
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Rincian PNBP</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Kode Akun</th>
              <th>Deskripsi</th>
              <th>Tanggal</th>
              <th className="text-right">Jumlah</th>
              <th>Status Setoran</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {(transactions || []).map((trx: any) => (
              <tr key={trx.id}>
                <td className="font-medium">{trx.account_code}</td>
                <td>{trx.description}</td>
                <td>{trx.date}</td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(trx.amount)}
                </td>
                <td>
                  <span
                    className={`badge ${
                      trx.remitted ? 'badge-success' : 'badge-warning'
                    }`}
                  >
                    {trx.remitted ? 'Sudah Disetor' : 'Belum Disetor'}
                  </span>
                </td>
                <td>
                  {!trx.remitted && (
                    <button className="text-primary-600 text-sm hover:underline">Setor</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
