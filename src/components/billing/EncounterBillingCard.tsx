import { FileText, User, Calendar, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

interface EncounterBillingCardProps {
  encounter: {
    id: string;
    patient_name: string;
    patient_mrn: string;
    encounter_date: string;
    payer: string;
    total_amount: number;
    paid_amount: number;
    status: 'draft' | 'finalized' | 'paid' | 'partial';
    items_count: number;
  };
  onAdjustment: () => void;
}

const statusColors = {
  draft: 'badge-info',
  finalized: 'badge-warning',
  paid: 'badge-success',
  partial: 'badge-warning',
};

const statusLabels = {
  draft: 'Draft',
  finalized: 'Finalized',
  paid: 'Lunas',
  partial: 'Sebagian',
};

export default function EncounterBillingCard({ encounter, onAdjustment }: EncounterBillingCardProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  const outstandingAmount = encounter.total_amount - encounter.paid_amount;

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <User size={18} className="text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">{encounter.patient_name}</h3>
          </div>
          <p className="text-sm text-gray-600 mt-1">MRN: {encounter.patient_mrn}</p>
        </div>
        <span className={`badge ${statusColors[encounter.status]}`}>
          {statusLabels[encounter.status]}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar size={16} className="mr-2" />
          {format(new Date(encounter.encounter_date), 'dd MMM yyyy')}
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <FileText size={16} className="mr-2" />
          {encounter.payer} • {encounter.items_count} item(s)
        </div>

        <div className="pt-3 border-t border-gray-200">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Total Tagihan</span>
            <span className="font-semibold text-gray-900">{formatCurrency(encounter.total_amount)}</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Sudah Dibayar</span>
            <span className="font-semibold text-green-600">{formatCurrency(encounter.paid_amount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Outstanding</span>
            <span className="font-bold text-primary-600">{formatCurrency(outstandingAmount)}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
        <button className="btn btn-secondary flex-1 text-sm">
          <FileText size={16} className="mr-2" />
          Detail
        </button>
        <button onClick={onAdjustment} className="btn btn-primary flex-1 text-sm">
          <DollarSign size={16} className="mr-2" />
          Penyesuaian
        </button>
      </div>
    </div>
  );
}
