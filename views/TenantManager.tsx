
import React, { useState } from 'react';
import { Tenant } from '../types';
import { Plus, Search, MoreVertical, Calendar, Users as UsersIcon } from 'lucide-react';

const MOCK_TENANTS: Tenant[] = [
  { id: '1', name: 'Klinik Sehat Utama', expiryDate: '2025-12-31', userQuota: 20, activeUsers: 14, features: ['EMR', 'SATU_SEHAT'], isActive: true },
  { id: '2', name: 'Praktek Mandiri Dr. Sastro', expiryDate: '2025-06-15', userQuota: 5, activeUsers: 2, features: ['EMR'], isActive: true },
  { id: '3', name: 'Apotek & Klinik Medika', expiryDate: '2024-10-01', userQuota: 50, activeUsers: 48, features: ['EMR', 'PHARMACY', 'SATU_SEHAT'], isActive: false },
];

const TenantManager: React.FC = () => {
  const [tenants] = useState<Tenant[]>(MOCK_TENANTS);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Manajemen Client (Tenants)</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium hover:bg-blue-700 transition-all shadow-md">
          <Plus size={18} /> Registrasi Client Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
          <p className="opacity-80 text-sm font-medium">Total Clients Aktif</p>
          <p className="text-3xl font-bold mt-2">154</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-slate-500 text-sm font-medium">Revenue Bulan Ini (MRR)</p>
          <p className="text-3xl font-bold mt-2 text-slate-800">Rp 124.500.000</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-slate-500 text-sm font-medium">System Health</p>
          <p className="text-3xl font-bold mt-2 text-emerald-500">99.9%</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari client berdasarkan nama atau ID..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 divide-y">
          {tenants.map((tenant) => (
            <div key={tenant.id} className="p-4 hover:bg-slate-50 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${tenant.isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-400'}`}>
                  {tenant.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 flex items-center gap-2">
                    {tenant.name}
                    {!tenant.isActive && <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase">Suspended</span>}
                  </h4>
                  <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar size={12} /> Expiry: {tenant.expiryDate}</span>
                    <span className="flex items-center gap-1"><UsersIcon size={12} /> {tenant.activeUsers} / {tenant.userQuota} Users</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex gap-1">
                  {tenant.features.map(f => (
                    <span key={f} className="text-[9px] bg-slate-100 border px-1.5 py-0.5 rounded text-slate-600 font-bold uppercase tracking-tighter">
                      {f.replace('_', ' ')}
                    </span>
                  ))}
                </div>
                <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TenantManager;
