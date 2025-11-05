import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import PaymentPanel from '../components/payment/PaymentPanel';
import ReceiptViewer from '../components/payment/ReceiptViewer';
import { Search } from 'lucide-react';

export default function PaymentPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBill, setSelectedBill] = useState<any>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const { data: pendingBills, isLoading } = useQuery({
    queryKey: ['pending-bills', searchTerm],
    queryFn: async () => {
      const response = await api.get('/payment/pending', {
        params: { search: searchTerm },
      });
      return response.data;
    },
  });

  const handlePaymentSuccess = (receipt: any) => {
    setReceiptData(receipt);
    setShowReceipt(true);
    setSelectedBill(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payment (Kasir)</h1>
          <p className="text-gray-600 mt-1">Proses pembayaran dari pasien</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari pasien atau nomor tagihan..."
                className="input pl-10 w-full"
              />
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tagihan Pending</h3>
            
            {isLoading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {(pendingBills || []).map((bill: any) => (
                  <div
                    key={bill.id}
                    onClick={() => setSelectedBill(bill)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedBill?.id === bill.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{bill.patient_name}</p>
                        <p className="text-sm text-gray-600">MRN: {bill.patient_mrn}</p>
                      </div>
                      <span className="text-lg font-bold text-primary-600">
                        {new Intl.NumberFormat('id-ID', {
                          style: 'currency',
                          currency: 'IDR',
                          minimumFractionDigits: 0,
                        }).format(bill.amount_due)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Penjamin: {bill.payer}</p>
                  </div>
                ))}
                
                {pendingBills && pendingBills.length === 0 && (
                  <p className="text-center text-gray-600 py-8">Tidak ada tagihan pending</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          {selectedBill ? (
            <PaymentPanel bill={selectedBill} onSuccess={handlePaymentSuccess} />
          ) : (
            <div className="card">
              <div className="text-center py-12">
                <p className="text-gray-600">Pilih tagihan untuk memproses pembayaran</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showReceipt && receiptData && (
        <ReceiptViewer
          receipt={receiptData}
          onClose={() => {
            setShowReceipt(false);
            setReceiptData(null);
          }}
        />
      )}
    </div>
  );
}
