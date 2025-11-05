import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';

export default function AgingTable() {
  const { data: agingData } = useQuery({
    queryKey: ['ar-aging'],
    queryFn: async () => {
      const response = await api.get('/ar/aging');
      return response.data;
    },
  });

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">AR Aging Analysis</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Payer</th>
              <th className="text-right">Current</th>
              <th className="text-right">1-30 Days</th>
              <th className="text-right">31-60 Days</th>
              <th className="text-right">61-90 Days</th>
              <th className="text-right">&gt;90 Days</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {(agingData || []).map((row: any) => (
              <tr key={row.payer}>
                <td className="font-medium">{row.payer}</td>
                <td className="text-right">{formatCurrency(row.current)}</td>
                <td className="text-right">{formatCurrency(row.days_1_30)}</td>
                <td className="text-right">{formatCurrency(row.days_31_60)}</td>
                <td className="text-right">{formatCurrency(row.days_61_90)}</td>
                <td className="text-right text-red-600 font-medium">
                  {formatCurrency(row.days_over_90)}
                </td>
                <td className="text-right font-semibold">{formatCurrency(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
