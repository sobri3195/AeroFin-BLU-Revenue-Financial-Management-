import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { CreditCard, Banknote, Smartphone, Save } from 'lucide-react';

interface PaymentPanelProps {
  bill: any;
  onSuccess: (receipt: any) => void;
}

type PaymentMethod = 'cash' | 'card' | 'transfer' | 'qris';

export default function PaymentPanel({ bill, onSuccess }: PaymentPanelProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [amount, setAmount] = useState(bill.amount_due.toString());
  const [reference, setReference] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/payment/collect', data);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['pending-bills'] });
      onSuccess(data.receipt);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      bill_id: bill.id,
      payment_method: paymentMethod,
      amount: parseFloat(amount),
      reference,
    });
  };

  const paymentMethods = [
    { value: 'cash', label: 'Tunai', icon: Banknote },
    { value: 'card', label: 'Kartu', icon: CreditCard },
    { value: 'transfer', label: 'Transfer', icon: CreditCard },
    { value: 'qris', label: 'QRIS', icon: Smartphone },
  ];

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  const change = parseFloat(amount) - bill.amount_due;

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Proses Pembayaran</h3>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Pasien:</span>
          <span className="font-semibold">{bill.patient_name}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Tagihan:</span>
          <span className="font-semibold text-primary-600">{formatCurrency(bill.amount_due)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Metode Pembayaran</label>
          <div className="grid grid-cols-2 gap-2">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.value}
                  type="button"
                  onClick={() => setPaymentMethod(method.value as PaymentMethod)}
                  className={`p-3 border-2 rounded-lg flex items-center justify-center transition-all ${
                    paymentMethod === method.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon size={20} className="mr-2" />
                  {method.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="label">Jumlah Bayar (IDR)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input"
            required
            min={bill.amount_due}
            step="1000"
          />
        </div>

        {(paymentMethod === 'card' || paymentMethod === 'transfer' || paymentMethod === 'qris') && (
          <div>
            <label className="label">Nomor Referensi</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="input"
              placeholder="No. approval / transaksi"
              required
            />
          </div>
        )}

        {paymentMethod === 'cash' && change >= 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-blue-900 font-medium">Kembalian:</span>
              <span className="text-xl font-bold text-blue-900">{formatCurrency(change)}</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={mutation.isPending || parseFloat(amount) < bill.amount_due}
          className="btn btn-primary w-full"
        >
          <Save size={18} className="mr-2" />
          {mutation.isPending ? 'Memproses...' : 'Proses Pembayaran'}
        </button>

        {mutation.isError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            Gagal memproses pembayaran. Silakan coba lagi.
          </div>
        )}
      </form>
    </div>
  );
}
