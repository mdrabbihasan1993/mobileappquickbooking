
import React, { useState } from 'react';
import { Parcel } from './types';
import { Icons } from './constants';
import ParcelList from './components/ParcelList';

const MOCK_PARCELS: Parcel[] = [
  {
    id: '1',
    recipientName: 'Test User',
    phone: '01930630063',
    address: 'Plot 42, Block C, Dhaka Cantonment',
    cod: 500,
    weight: 'N/A',
    district: 'Dhaka',
    area: 'Dhaka cantonment',
    note: 'Call before delivery',
    createdAt: '04 Jan, 12:59 AM',
    status: 'pending'
  },
  {
    id: '2',
    recipientName: 'Ariful Islam',
    phone: '01712345678',
    address: 'H-12, Rd-4, Dhanmondi',
    cod: 1200,
    weight: '1.5kg',
    district: 'Dhaka',
    area: 'Dhanmondi',
    note: 'Fragile items',
    createdAt: '05 Jan, 10:15 AM',
    status: 'pending'
  }
];

const App: React.FC = () => {
  const [parcels, setParcels] = useState<Parcel[]>(MOCK_PARCELS);
  const [copying, setCopying] = useState(false);

  const publicLink = "https://7tonexpress.com/create-parcel/206";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicLink);
    setCopying(true);
    setTimeout(() => setCopying(false), 2000);
  };

  const handleApprove = (id: string, lot: string, weight: string, cod: string) => {
    alert(`Approving Parcel ID: ${id}\nLot: ${lot}\nWeight: ${weight}\nCOD: ${cod}`);
    setParcels(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] flex flex-col items-center">
      {/* Mobile AppBar */}
      <div className="w-full bg-brandBlue text-white py-5 px-6 sticky top-0 z-50 shadow-lg flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">Parcel Manager</h1>
        <div className="relative">
          <span className="absolute -top-1 -right-1 bg-brandOrange text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-brandBlue">
            {parcels.length}
          </span>
          <Icons.Package />
        </div>
      </div>

      <div className="w-full max-w-md px-4 py-6 space-y-6 pb-20">
        
        {/* Registration Link Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-brandBlue font-bold text-sm mb-3 flex items-center gap-2">
            <span className="text-brandOrange"><Icons.Copy /></span>
            Registration Link
          </h2>
          <div className="flex flex-col gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-mono text-slate-500 break-all">
              {publicLink}
            </div>
            <button 
              onClick={handleCopyLink}
              className={`w-full py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-md active:scale-95 ${
                copying ? 'bg-green-600' : 'bg-brandBlue'
              } text-white`}
            >
              {copying ? <Icons.CheckCircle /> : <Icons.Copy />}
              {copying ? 'Link Copied!' : 'Copy Public Link'}
            </button>
          </div>
        </div>

        {/* Parcel Section Header */}
        <div className="flex items-center justify-between px-1">
          <h3 className="font-black text-brandBlue uppercase text-xs tracking-widest">
            Pending Queue ({parcels.length})
          </h3>
        </div>

        {/* Scrollable List of Cards */}
        <ParcelList parcels={parcels} onApprove={handleApprove} />

        {parcels.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 opacity-30 text-brandBlue">
            <Icons.Package />
            <p className="font-bold mt-2">All Clear!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
