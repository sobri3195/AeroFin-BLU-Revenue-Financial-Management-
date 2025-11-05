import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import FinanceKPI from '../components/dashboard/FinanceKPI';
import RevenueChart from '../components/dashboard/RevenueChart';
import PayerMixChart from '../components/dashboard/PayerMixChart';
import AgingTable from '../components/dashboard/AgingTable';
import ClaimStatusWidget from '../components/dashboard/ClaimStatusWidget';
import ExceptionAlert from '../components/dashboard/ExceptionAlert';
import { TrendingUp, DollarSign, AlertCircle, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const { data: kpiData } = useQuery({
    queryKey: ['dashboard-kpi'],
    queryFn: async () => {
      const response = await api.get('/dashboard/kpi');
      return response.data;
    },
  });

  const { data: exceptions } = useQuery({
    queryKey: ['dashboard-exceptions'],
    queryFn: async () => {
      const response = await api.get('/dashboard/exceptions');
      return response.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Monitor kinerja finansial rumah sakit</p>
        </div>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </div>

      {exceptions && exceptions.length > 0 && (
        <div className="space-y-3">
          {exceptions.map((exception: any, index: number) => (
            <ExceptionAlert key={index} exception={exception} />
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FinanceKPI
          title="Pendapatan Harian"
          value={kpiData?.dailyRevenue || 0}
          change={kpiData?.dailyRevenueChange || 0}
          icon={DollarSign}
          color="green"
        />
        <FinanceKPI
          title="Outstanding AR"
          value={kpiData?.outstandingAR || 0}
          change={kpiData?.arChange || 0}
          icon={TrendingUp}
          color="blue"
        />
        <FinanceKPI
          title="Klaim Terblokir"
          value={kpiData?.blockedClaims || 0}
          change={kpiData?.blockedClaimsChange || 0}
          icon={AlertCircle}
          color="red"
          isCount
        />
        <FinanceKPI
          title="Approval Rate"
          value={kpiData?.approvalRate || 0}
          change={kpiData?.approvalRateChange || 0}
          icon={CheckCircle}
          color="purple"
          isPercentage
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <PayerMixChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AgingTable />
        </div>
        <div>
          <ClaimStatusWidget />
        </div>
      </div>
    </div>
  );
}
