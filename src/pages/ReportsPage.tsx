import { useState } from 'react';
import { Download, FileText, DollarSign, TrendingUp, BarChart3 } from 'lucide-react';

export default function ReportsPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const reports = [
    {
      category: 'Pendapatan',
      icon: DollarSign,
      color: 'bg-green-100 text-green-700',
      items: [
        { name: 'Laporan Pendapatan Harian', description: 'Ringkasan pendapatan per hari' },
        { name: 'Laporan Payer Mix', description: 'Distribusi pendapatan per penjamin' },
        { name: 'Laporan Revenue Cycle', description: 'Analisis siklus pendapatan' },
      ],
    },
    {
      category: 'Klaim',
      icon: FileText,
      color: 'bg-blue-100 text-blue-700',
      items: [
        { name: 'Laporan Status Klaim', description: 'Status klaim (approved/blocked/pending)' },
        { name: 'Laporan Denial Analysis', description: 'Analisis alasan penolakan klaim' },
        { name: 'Laporan Recovery Rate', description: 'Tingkat pemulihan klaim terblokir' },
      ],
    },
    {
      category: 'Piutang',
      icon: TrendingUp,
      color: 'bg-yellow-100 text-yellow-700',
      items: [
        { name: 'Laporan AR Aging', description: 'Umur piutang per penjamin' },
        { name: 'Laporan Koleksi', description: 'Realisasi penagihan piutang' },
        { name: 'Laporan Write-off', description: 'Penghapusan piutang' },
      ],
    },
    {
      category: 'Keuangan',
      icon: BarChart3,
      color: 'bg-purple-100 text-purple-700',
      items: [
        { name: 'Laporan Laba Rugi', description: 'Income Statement' },
        { name: 'Neraca', description: 'Balance Sheet' },
        { name: 'Laporan Arus Kas', description: 'Cash Flow Statement' },
        { name: 'Trial Balance', description: 'Neraca Saldo' },
      ],
    },
  ];

  const handleDownload = (reportName: string) => {
    console.log(`Downloading ${reportName} from ${startDate} to ${endDate}`);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Laporan</h1>
        <p className="text-gray-600 mt-1">Generate dan ekspor laporan keuangan</p>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Periode</h3>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="label">Tanggal Mulai</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input"
            />
          </div>
          <div className="flex-1">
            <label className="label">Tanggal Akhir</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="input"
            />
          </div>
        </div>
      </div>

      {reports.map((category) => {
        const Icon = category.icon;
        return (
          <div key={category.category} className="card">
            <div className="flex items-center mb-4">
              <div className={`p-2 rounded-lg ${category.color} mr-3`}>
                <Icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{category.category}</h3>
            </div>
            <div className="space-y-3">
              {category.items.map((report) => (
                <div
                  key={report.name}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h4 className="font-medium text-gray-900">{report.name}</h4>
                    <p className="text-sm text-gray-600">{report.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownload(report.name)}
                      className="btn btn-secondary"
                    >
                      <Download size={16} className="mr-2" />
                      PDF
                    </button>
                    <button
                      onClick={() => handleDownload(report.name)}
                      className="btn btn-secondary"
                    >
                      <Download size={16} className="mr-2" />
                      Excel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
