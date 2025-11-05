import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

interface ExceptionAlertProps {
  exception: {
    type: 'discount_limit' | 'refund_multiple' | 'reconciliation_diff' | 'budget_overrun';
    message: string;
    severity: 'high' | 'medium' | 'low';
    link?: string;
  };
}

const severityColors = {
  high: 'bg-red-50 border-red-200 text-red-800',
  medium: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  low: 'bg-blue-50 border-blue-200 text-blue-800',
};

export default function ExceptionAlert({ exception }: ExceptionAlertProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className={`flex items-start p-4 border rounded-lg ${severityColors[exception.severity]}`}>
      <AlertTriangle className="flex-shrink-0 mt-0.5" size={20} />
      <div className="flex-1 ml-3">
        <p className="font-medium">{exception.message}</p>
        {exception.link && (
          <a href={exception.link} className="text-sm underline mt-1 inline-block">
            Lihat Detail
          </a>
        )}
      </div>
      <button onClick={() => setIsVisible(false)} className="flex-shrink-0 ml-3 hover:opacity-70">
        <X size={20} />
      </button>
    </div>
  );
}
