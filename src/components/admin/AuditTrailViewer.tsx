import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { Search } from 'lucide-react';

export default function AuditTrailViewer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const { data: auditLogs } = useQuery({
    queryKey: ['audit-logs', searchTerm, actionFilter],
    queryFn: async () => {
      const response = await api.get('/admin/audit-trail', {
        params: {
          search: searchTerm,
          action: actionFilter !== 'all' ? actionFilter : undefined,
        },
      });
      return response.data;
    },
  });

  const actionTypes = [
    { value: 'all', label: 'Semua Aksi' },
    { value: 'create', label: 'Create' },
    { value: 'update', label: 'Update' },
    { value: 'delete', label: 'Delete' },
    { value: 'payment', label: 'Payment' },
    { value: 'adjustment', label: 'Adjustment' },
    { value: 'refund', label: 'Refund' },
  ];

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Trail</h3>

      <div className="flex gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari user, aksi, atau deskripsi..."
            className="input pl-10 w-full"
          />
        </div>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="input"
        >
          {actionTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Module</th>
              <th>Description</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            {(auditLogs || []).map((log: any) => (
              <tr key={log.id}>
                <td className="whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleString('id-ID')}
                </td>
                <td className="font-medium">{log.user_name}</td>
                <td>
                  <span
                    className={`badge ${
                      log.action === 'create'
                        ? 'badge-success'
                        : log.action === 'update'
                        ? 'badge-info'
                        : log.action === 'delete'
                        ? 'badge-danger'
                        : 'badge-warning'
                    }`}
                  >
                    {log.action}
                  </span>
                </td>
                <td>{log.module}</td>
                <td>{log.description}</td>
                <td className="text-sm text-gray-600">{log.ip_address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
