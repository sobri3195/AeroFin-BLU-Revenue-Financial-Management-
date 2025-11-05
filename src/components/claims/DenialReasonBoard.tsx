import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { AlertTriangle } from 'lucide-react';

export default function DenialReasonBoard() {
  const { data: denialStats } = useQuery({
    queryKey: ['denial-stats'],
    queryFn: async () => {
      const response = await api.get('/claims/denial-stats');
      return response.data;
    },
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <AlertTriangle size={20} className="text-orange-600 mr-2" />
        Top Alasan Penolakan
      </h3>
      
      <div className="space-y-3">
        {(denialStats || []).map((stat: any, index: number) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{stat.reason}</span>
              <span className="text-sm font-bold text-gray-900">{stat.count}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-500 h-2 rounded-full"
                style={{
                  width: `${(stat.count / (denialStats[0]?.count || 1)) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
        
        {(!denialStats || denialStats.length === 0) && (
          <p className="text-sm text-gray-600 text-center py-4">Tidak ada data penolakan</p>
        )}
      </div>
    </div>
  );
}
