import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface FinanceKPIProps {
  title: string;
  value: number;
  change: number;
  icon: LucideIcon;
  color: 'green' | 'blue' | 'red' | 'purple';
  isCount?: boolean;
  isPercentage?: boolean;
}

const colorClasses = {
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
  red: 'bg-red-100 text-red-700',
  purple: 'bg-purple-100 text-purple-700',
};

export default function FinanceKPI({
  title,
  value,
  change,
  icon: Icon,
  color,
  isCount,
  isPercentage,
}: FinanceKPIProps) {
  const formatValue = () => {
    if (isCount) return value.toLocaleString('id-ID');
    if (isPercentage) return `${value.toFixed(1)}%`;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const isPositive = change >= 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-2xl font-bold text-gray-900">{formatValue()}</p>
        <div className="flex items-center text-sm">
          {isPositive ? (
            <TrendingUp size={16} className="text-green-600 mr-1" />
          ) : (
            <TrendingDown size={16} className="text-red-600 mr-1" />
          )}
          <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
            {Math.abs(change).toFixed(1)}%
          </span>
          <span className="text-gray-500 ml-2">vs bulan lalu</span>
        </div>
      </div>
    </div>
  );
}
