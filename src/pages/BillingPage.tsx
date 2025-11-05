import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import EncounterBillingCard from '../components/billing/EncounterBillingCard';
import AdjustmentDrawer from '../components/billing/AdjustmentDrawer';
import { Search, Filter, Plus } from 'lucide-react';

export default function BillingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPayer, setSelectedPayer] = useState('all');
  const [selectedEncounter, setSelectedEncounter] = useState<string | null>(null);
  const [adjustmentOpen, setAdjustmentOpen] = useState(false);

  const { data: encounters, isLoading } = useQuery({
    queryKey: ['encounters', searchTerm, selectedPayer],
    queryFn: async () => {
      const response = await api.get('/billing/encounters', {
        params: {
          search: searchTerm,
          payer: selectedPayer !== 'all' ? selectedPayer : undefined,
        },
      });
      return response.data;
    },
  });

  const { data: payers } = useQuery({
    queryKey: ['payers'],
    queryFn: async () => {
      const response = await api.get('/admin/payers');
      return response.data;
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Billing</h1>
          <p className="text-gray-600 mt-1">Kelola tagihan pasien dari order klinis</p>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari berdasarkan nama, no. RM, atau encounter..."
              className="input pl-10 w-full"
            />
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={selectedPayer}
                onChange={(e) => setSelectedPayer(e.target.value)}
                className="input pl-10 pr-8"
              >
                <option value="all">Semua Penjamin</option>
                {(payers || []).map((payer: any) => (
                  <option key={payer.id} value={payer.id}>
                    {payer.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p className="text-gray-600 mt-2">Loading...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(encounters || []).map((encounter: any) => (
            <EncounterBillingCard
              key={encounter.id}
              encounter={encounter}
              onAdjustment={() => {
                setSelectedEncounter(encounter.id);
                setAdjustmentOpen(true);
              }}
            />
          ))}
        </div>
      )}

      {encounters && encounters.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">Tidak ada data encounter</p>
        </div>
      )}

      {adjustmentOpen && selectedEncounter && (
        <AdjustmentDrawer
          encounterId={selectedEncounter}
          onClose={() => {
            setAdjustmentOpen(false);
            setSelectedEncounter(null);
          }}
        />
      )}
    </div>
  );
}
