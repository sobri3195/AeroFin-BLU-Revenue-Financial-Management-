import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react';

export default function ClaimStatusWidget() {
  const { data: claimStats } = useQuery({
    queryKey: ['claim-stats'],
    queryFn: async () => {
      const response = await api.get('/claims/stats');
      return response.data;
    },
  });

  const stats = [
    {
      label: 'Approved',
      value: claimStats?.approved || 0,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      label: 'Pending',
      value: claimStats?.pending || 0,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      label: 'Blocked',
      value: claimStats?.blocked || 0,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
    {
      label: 'Appeal',
      value: claimStats?.appeal || 0,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Klaim</h3>
      <div className="space-y-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon size={20} className={stat.color} />
                </div>
                <span className="ml-3 font-medium text-gray-700">{stat.label}</span>
              </div>
              <span className="text-xl font-bold text-gray-900">{stat.value}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Klaim</span>
          <span className="font-semibold text-gray-900">
            {(claimStats?.approved || 0) +
              (claimStats?.pending || 0) +
              (claimStats?.blocked || 0) +
              (claimStats?.appeal || 0)}
          </span>
        </div>
      </div>
    </div>
  );
}
