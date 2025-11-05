import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { X, Save } from 'lucide-react';

interface AdjustmentDrawerProps {
  encounterId: string;
  onClose: () => void;
}

export default function AdjustmentDrawer({ encounterId, onClose }: AdjustmentDrawerProps) {
  const [adjustmentType, setAdjustmentType] = useState<'discount' | 'correction'>('discount');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/billing/adjustment', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['encounters'] });
      onClose();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      encounter_id: encounterId,
      type: adjustmentType,
      amount: parseFloat(amount),
      reason,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Penyesuaian Tagihan</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="label">Tipe Penyesuaian</label>
            <select
              value={adjustmentType}
              onChange={(e) => setAdjustmentType(e.target.value as any)}
              className="input"
              required
            >
              <option value="discount">Diskon</option>
              <option value="correction">Koreksi</option>
            </select>
          </div>

          <div>
            <label className="label">Jumlah (IDR)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input"
              placeholder="0"
              required
              min="0"
              step="1000"
            />
          </div>

          <div>
            <label className="label">Alasan</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="input"
              rows={4}
              placeholder="Jelaskan alasan penyesuaian..."
              required
            />
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Catatan:</strong> Penyesuaian memerlukan persetujuan dari supervisor.
              Audit trail akan dicatat secara otomatis.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="btn btn-secondary flex-1">
              Batal
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="btn btn-primary flex-1"
            >
              <Save size={18} className="mr-2" />
              {mutation.isPending ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
