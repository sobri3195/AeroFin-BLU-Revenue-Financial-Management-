import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';

export default function BudgetPlanner() {
  const { data: programs } = useQuery({
    queryKey: ['budget-programs'],
    queryFn: async () => {
      const response = await api.get('/budget/programs');
      return response.data;
    },
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Program & Kegiatan</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Program</th>
              <th>Kegiatan</th>
              <th className="text-right">Pagu</th>
              <th className="text-right">Realisasi</th>
              <th className="text-right">Sisa</th>
              <th className="text-right">%</th>
            </tr>
          </thead>
          <tbody>
            {(programs || []).map((program: any) => (
              <tr key={program.id}>
                <td className="font-medium">{program.name}</td>
                <td>{program.activity}</td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(program.allocated)}
                </td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(program.realized)}
                </td>
                <td className="text-right">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(program.allocated - program.realized)}
                </td>
                <td className="text-right">
                  <span
                    className={`badge ${
                      (program.realized / program.allocated) * 100 > 90
                        ? 'badge-danger'
                        : (program.realized / program.allocated) * 100 > 75
                        ? 'badge-warning'
                        : 'badge-success'
                    }`}
                  >
                    {((program.realized / program.allocated) * 100).toFixed(1)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
