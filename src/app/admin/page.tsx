'use client';
import React, { useState } from 'react';
import { Check, X, ShieldAlert } from 'lucide-react';

export default function AdminDashboard() {
  const [requests, setRequests] = useState([
    { id: 'req_01', userName: 'crypto_boss', amount: '500.00', method: 'TON', account: 'EQBvW8...9xZ' },
    { id: 'req_02', userName: 'alex_earn', amount: '1200.00', method: 'USDT_TRC20', account: 'TYDvh8...Kop' },
  ]);

  const handleAction = (id: string, action: string) => {
    alert(`Withdrawal #${id} ${action}`);
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-white p-6">
      <div className="flex items-center justify-between pb-6 border-b border-gray-800">
        <div>
          <h1 className="text-2xl font-bold">Feboxy Admin Panel</h1>
          <p className="text-xs text-gray-400">Withdrawal Approvals</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-bold">
          <ShieldAlert className="w-4 h-4" />
          <span>Admin</span>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {requests.map(r => (
          <div key={r.id} className="p-4 rounded-xl bg-[#11131F] border border-gray-800 flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">@{r.userName}</span>
                <span className="text-[10px] bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded">{r.method}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{r.account}</p>
              <span className="text-purple-400 font-bold text-sm">{r.amount} PTS</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleAction(r.id, 'Approved')} className="p-2 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                <Check className="w-4 h-4" />
              </button>
              <button onClick={() => handleAction(r.id, 'Rejected')} className="p-2 rounded-lg bg-rose-600/20 text-rose-400 border border-rose-500/30">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
