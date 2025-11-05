import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import BudgetPlanner from '../components/budget/BudgetPlanner';

export default function BudgetPage() {
  const { data: budgetData } = useQuery({
    queryKey: ['budget-summary'],
    queryFn: async () => {
      const response = await api.get('/budget/summary');
      return response.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Anggaran BLU</h1>
        <p className="text-gray-600 mt-1">Perencanaan dan realisasi anggaran</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Pagu Anggaran</h3>
          <p className="text-3xl font-bold text-primary-600">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
            }).format(budgetData?.allocated || 0)}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Realisasi</h3>
          <p className="text-3xl font-bold text-green-600">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
            }).format(budgetData?.realized || 0)}
          </p>
          <p className="text-sm text-gray-600 mt-2">
            {((budgetData?.realized / budgetData?.allocated) * 100 || 0).toFixed(1)}% dari pagu
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Sisa Anggaran</h3>
          <p className="text-3xl font-bold text-blue-600">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
            }).format((budgetData?.allocated || 0) - (budgetData?.realized || 0))}
          </p>
        </div>
      </div>

      <BudgetPlanner />
    </div>
  );
}
