import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import ClaimValidator from '../components/claims/ClaimValidator';
import DenialReasonBoard from '../components/claims/DenialReasonBoard';
import { Filter, Upload, CheckCircle, Clock, XCircle } from 'lucide-react';

type ClaimStatus = 'draft' | 'submitted' | 'approved' | 'blocked' | 'appeal';

export default function ClaimsPage() {
  const [selectedStatus, setSelectedStatus] = useState<ClaimStatus | 'all'>('all');
  const [selectedClaim, setSelectedClaim] = useState<any>(null);

  const { data: claims, isLoading } = useQuery({
    queryKey: ['claims', selectedStatus],
    queryFn: async () => {
      const response = await api.get('/claims/cases', {
        params: { status: selectedStatus !== 'all' ? selectedStatus : undefined },
      });
      return response.data;
    },
  });

  const statusConfig = {
    draft: { label: 'Draft', color: 'badge-info', icon: Clock },
    submitted: { label: 'Submitted', color: 'badge-warning', icon: Upload },
    approved: { label: 'Approved', color: 'badge-success', icon: CheckCircle },
    blocked: { label: 'Blocked', color: 'badge-danger', icon: XCircle },
    appeal: { label: 'Appeal', color: 'badge-warning', icon: Clock },
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Klaim (BPJS/Asuransi)</h1>
          <p className="text-gray-600 mt-1">Kelola klaim dan proses verifikasi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="card">
            <div className="flex gap-2 overflow-x-auto">
              {['all', 'draft', 'submitted', 'approved', 'blocked', 'appeal'].map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedStatus === status
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'Semua' : statusConfig[status as ClaimStatus].label}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <div className="space-y-3">
                {(claims || []).map((claim: any) => {
                  const config = statusConfig[claim.status as ClaimStatus];
                  const Icon = config.icon;
                  
                  return (
                    <div
                      key={claim.id}
                      onClick={() => setSelectedClaim(claim)}
                      className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 cursor-pointer transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{claim.patient_name}</h3>
                            <span className={`badge ${config.color}`}>
                              {config.label}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">No. SEP: {claim.sep_number}</p>
                          <p className="text-sm text-gray-600">Diagnosa: {claim.diagnosis}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary-600">
                            {new Intl.NumberFormat('id-ID', {
                              style: 'currency',
                              currency: 'IDR',
                              minimumFractionDigits: 0,
                            }).format(claim.claim_amount)}
                          </p>
                          <p className="text-xs text-gray-500">{claim.payer}</p>
                        </div>
                      </div>
                      
                      {claim.denial_reason && (
                        <div className="bg-red-50 border border-red-200 rounded p-2 mt-2">
                          <p className="text-sm text-red-800">
                            <strong>Alasan Penolakan:</strong> {claim.denial_reason}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {claims && claims.length === 0 && (
                  <p className="text-center text-gray-600 py-8">Tidak ada klaim ditemukan</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          <DenialReasonBoard />
        </div>
      </div>

      {selectedClaim && (
        <ClaimValidator
          claim={selectedClaim}
          onClose={() => setSelectedClaim(null)}
        />
      )}
    </div>
  );
}
