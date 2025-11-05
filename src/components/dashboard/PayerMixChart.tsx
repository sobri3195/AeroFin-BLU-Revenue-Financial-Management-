import { useQuery } from '@tanstack/react-query';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import api from '../../lib/api';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function PayerMixChart() {
  const { data: payerData } = useQuery({
    queryKey: ['payer-mix'],
    queryFn: async () => {
      const response = await api.get('/dashboard/payer-mix');
      return response.data;
    },
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Payer Mix</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={payerData || []}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {(payerData || []).map((_entry: any, index: number) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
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
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
