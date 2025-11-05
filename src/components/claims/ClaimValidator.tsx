import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { X, CheckCircle, XCircle, Upload } from 'lucide-react';

interface ClaimValidatorProps {
  claim: any;
  onClose: () => void;
}

export default function ClaimValidator({ claim, onClose }: ClaimValidatorProps) {
  const [action, setAction] = useState<'submit' | 'approve' | 'reject' | null>(null);
  const [reason, setReason] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const endpoint = action === 'submit' ? '/claims/submit' : `/claims/${action}`;
      const response = await api.post(endpoint, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['claims'] });
      onClose();
    },
  });

  const handleAction = () => {
    if (!action) return;
    
    mutation.mutate({
      claim_id: claim.id,
      reason: action === 'reject' ? reason : undefined,
    });
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Validasi Klaim</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Nama Pasien</p>
                <p className="font-semibold">{claim.patient_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">No. SEP</p>
                <p className="font-semibold">{claim.sep_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Diagnosa</p>
                <p className="font-semibold">{claim.diagnosis}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Kode ICD</p>
                <p className="font-semibold">{claim.icd_code}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Penjamin</p>
                <p className="font-semibold">{claim.payer}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nilai Klaim</p>
                <p className="font-semibold text-primary-600">{formatCurrency(claim.claim_amount)}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Dokumen Lampiran</h3>
            <div className="space-y-2">
              {(claim.documents || []).map((doc: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">{doc.name}</span>
                  <button className="text-primary-600 text-sm hover:underline">Download</button>
                </div>
              ))}
              {(!claim.documents || claim.documents.length === 0) && (
                <p className="text-sm text-gray-600">Tidak ada dokumen</p>
              )}
            </div>
          </div>

          {claim.status === 'draft' && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tindakan</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setAction('submit')}
                  className={`btn flex-1 ${
                    action === 'submit' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  <Upload size={18} className="mr-2" />
                  Submit Klaim
                </button>
              </div>
            </div>
          )}

          {claim.status === 'submitted' && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tindakan</h3>
              <div className="flex gap-3 mb-4">
                <button
                  onClick={() => setAction('approve')}
                  className={`btn flex-1 ${
                    action === 'approve' ? 'bg-green-600 text-white' : 'btn-secondary'
                  }`}
                >
                  <CheckCircle size={18} className="mr-2" />
                  Approve
                </button>
                <button
                  onClick={() => setAction('reject')}
                  className={`btn flex-1 ${
                    action === 'reject' ? 'btn-danger' : 'btn-secondary'
                  }`}
                >
                  <XCircle size={18} className="mr-2" />
                  Reject
                </button>
              </div>

              {action === 'reject' && (
                <div>
                  <label className="label">Alasan Penolakan</label>
                  <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="input"
                    rows={4}
                    placeholder="Jelaskan alasan penolakan..."
                    required
                  />
                </div>
              )}
            </div>
          )}

          {action && (
            <div className="flex gap-3 pt-4 border-t">
              <button onClick={onClose} className="btn btn-secondary flex-1">
                Batal
              </button>
              <button
                onClick={handleAction}
                disabled={mutation.isPending || (action === 'reject' && !reason)}
                className="btn btn-primary flex-1"
              >
                {mutation.isPending ? 'Memproses...' : 'Konfirmasi'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
