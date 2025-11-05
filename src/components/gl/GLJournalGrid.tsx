import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';

interface GLJournalGridProps {
  period: string;
}

export default function GLJournalGrid({ period }: GLJournalGridProps) {
  const { data: journals } = useQuery({
    queryKey: ['journals', period],
    queryFn: async () => {
      const response = await api.get('/gl/journals', {
        params: { period },
      });
      return response.data;
    },
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Jurnal Entries</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>No. Jurnal</th>
              <th>Tanggal</th>
              <th>Deskripsi</th>
              <th>Tipe</th>
              <th className="text-right">Jumlah</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {(journals || []).map((journal: any) => (
              <tr key={journal.id}>
                <td className="font-medium">{journal.number}</td>
                <td>{journal.date}</td>
                <td>{journal.description}</td>
                <td>
                  <span
                    className={`badge ${
                      journal.type === 'auto' ? 'badge-info' : 'badge-warning'
                    }`}
                  >
                    {journal.type === 'auto' ? 'Otomatis' : 'Manual'}
                  </span>
                </td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(journal.amount)}
                </td>
                <td>
                  <span
                    className={`badge ${
                      journal.status === 'posted' ? 'badge-success' : 'badge-warning'
                    }`}
                  >
                    {journal.status}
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
  );
}
