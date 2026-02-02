
import React, { useState } from 'react';
import { Parcel } from '../types';
import { Icons } from '../constants';

interface ParcelListProps {
  parcels: Parcel[];
  onApprove: (id: string, lot: string, weight: string, cod: string) => void;
}

const ParcelList: React.FC<ParcelListProps> = ({ parcels, onApprove }) => {
  const [approvals, setApprovals] = useState<Record<string, { lot: string; weight: string; cod: string }>>({});

  const handleInputChange = (id: string, field: 'lot' | 'weight' | 'cod', value: string) => {
    setApprovals(prev => ({
      ...prev,
      [id]: {
        ...(prev[id] || { lot: '', weight: '', cod: '' }),
        [field]: value
      }
    }));
  };

  return (
    <div className="space-y-4">
      {parcels.map((parcel) => (
        <div key={parcel.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-2 duration-300">
          {/* Card Header */}
          <div className="p-5 border-b border-slate-50 flex justify-between items-start">
            <div>
              <h4 className="font-bold text-brandBlue text-lg leading-tight">{parcel.recipientName}</h4>
              <p className="text-slate-500 font-mono text-sm mt-1 flex items-center gap-1.5">
                <span className="text-brandOrange opacity-70">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                {parcel.phone}
              </p>
            </div>
            <div className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-lg font-bold">
              {parcel.createdAt}
            </div>
          </div>

          {/* Details Section */}
          <div className="p-5 space-y-4">
            <div className="flex gap-2">
              <span className="bg-brandBlue/5 text-brandBlue text-[10px] font-bold px-2.5 py-1 rounded-full border border-brandBlue/10 uppercase tracking-wider">
                {parcel.district}
              </span>
              <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                {parcel.area}
              </span>
            </div>
            
            <p className="text-slate-600 text-sm leading-relaxed">
              <span className="font-bold text-slate-400 block text-[10px] uppercase mb-0.5">Address</span>
              {parcel.address}
            </p>

            {parcel.note && (
              <div className="bg-orange-50 border-l-4 border-brandOrange p-3 rounded-r-xl">
                <p className="text-xs text-brandOrange font-medium">Note: {parcel.note}</p>
              </div>
            )}

            {/* Input Form Controls */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Lot Number</label>
                <input 
                  type="text" 
                  placeholder="e.g. 701"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brandBlue focus:ring-1 focus:ring-brandBlue outline-none shadow-sm transition-all"
                  onChange={(e) => handleInputChange(parcel.id, 'lot', e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Weight</label>
                <input 
                  type="text" 
                  placeholder="e.g. 1.5kg"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brandBlue focus:ring-1 focus:ring-brandBlue outline-none shadow-sm transition-all"
                  onChange={(e) => handleInputChange(parcel.id, 'weight', e.target.value)}
                />
              </div>
              <div className="col-span-2 space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Cash on Delivery (COD)</label>
                <input 
                  type="text" 
                  placeholder="Enter amount"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brandBlue focus:ring-1 focus:ring-brandBlue outline-none shadow-sm transition-all font-bold text-brandBlue"
                  onChange={(e) => handleInputChange(parcel.id, 'cod', e.target.value)}
                />
              </div>
            </div>

            {/* Approval Button */}
            <button 
              onClick={() => {
                const data = approvals[parcel.id] || { lot: '', weight: '', cod: '' };
                onApprove(parcel.id, data.lot, data.weight, data.cod);
              }}
              className="w-full bg-brandOrange hover:bg-orange-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-brandOrange/20 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Icons.CheckCircle />
              Approve Parcel
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ParcelList;
