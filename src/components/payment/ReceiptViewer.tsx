import { X, Printer, Download } from 'lucide-react';
import { format } from 'date-fns';

interface ReceiptViewerProps {
  receipt: any;
  onClose: () => void;
}

export default function ReceiptViewer({ receipt, onClose }: ReceiptViewerProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 print:hidden">
          <h2 className="text-xl font-semibold text-gray-900">Kuitansi Pembayaran</h2>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="btn btn-secondary">
              <Printer size={18} className="mr-2" />
              Print
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-8" id="receipt">
          <div className="text-center mb-8 border-b pb-6">
            <h1 className="text-2xl font-bold text-gray-900">RS AEROFIN</h1>
            <p className="text-gray-600 mt-2">Jl. Contoh No. 123, Jakarta 12345</p>
            <p className="text-gray-600">Tel: (021) 1234-5678</p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">KUITANSI PEMBAYARAN</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">No. Kuitansi</p>
                <p className="font-semibold">{receipt.receipt_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Tanggal</p>
                <p className="font-semibold">
                  {format(new Date(receipt.payment_date), 'dd MMM yyyy HH:mm')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nama Pasien</p>
                <p className="font-semibold">{receipt.patient_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">No. Rekam Medis</p>
                <p className="font-semibold">{receipt.patient_mrn}</p>
              </div>
            </div>
          </div>

          <div className="mb-6 border-t pt-4">
            <h4 className="font-semibold text-gray-900 mb-3">Detail Pembayaran</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Tagihan</span>
                <span className="font-semibold">{formatCurrency(receipt.amount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Metode Pembayaran</span>
                <span className="font-semibold capitalize">{receipt.payment_method}</span>
              </div>
              {receipt.reference && (
                <div className="flex justify-between">
                  <span className="text-gray-600">No. Referensi</span>
                  <span className="font-semibold">{receipt.reference}</span>
                </div>
              )}
              {receipt.change > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Kembalian</span>
                  <span className="font-semibold">{formatCurrency(receipt.change)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between text-lg">
              <span className="font-bold text-gray-900">Total Dibayar</span>
              <span className="font-bold text-primary-600">{formatCurrency(receipt.amount)}</span>
            </div>
          </div>

          <div className="border-t pt-6 mt-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-12">Kasir</p>
                <p className="font-semibold border-t border-gray-300 inline-block px-8 pt-2">
                  {receipt.cashier_name}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-12">Penerima</p>
                <p className="font-semibold border-t border-gray-300 inline-block px-8 pt-2">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </p>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-gray-500 mt-8 border-t pt-4">
            <p>Dokumen ini dibuat secara elektronik dan sah tanpa tanda tangan</p>
            <p className="mt-1">Terima kasih atas kepercayaan Anda</p>
          </div>
        </div>
      </div>
    </div>
  );
}
