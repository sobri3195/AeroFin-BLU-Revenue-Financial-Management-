import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../../lib/api';

export default function RevenueChart() {
  const { data: revenueData } = useQuery({
    queryKey: ['revenue-chart'],
    queryFn: async () => {
      const response = await api.get('/dashboard/revenue-trend');
      return response.data;
    },
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Tren Pendapatan</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenueData || []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip
            formatter={(value: number) =>
              new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(value)
            }
          />
          <Legend />
          <Line type="monotone" dataKey="revenue" name="Pendapatan" stroke="#2563eb" strokeWidth={2} />
          <Line type="monotone" dataKey="target" name="Target" stroke="#dc2626" strokeWidth={2} strokeDasharray="5 5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
