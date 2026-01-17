
import React from 'react';
import { CreditCard, Wallet, TrendingUp, Download, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DATA = [
  { name: 'Dr. John', fee: 15000000 },
  { name: 'Dr. Jane', fee: 12500000 },
  { name: 'Ns. Sarah', fee: 4500000 },
  { name: 'Dr. Budi', fee: 18000000 },
];

const BillingView: React.FC = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Keuangan & Payroll Nakes</h2>
          <p className="text-slate-500">Manajemen budget fee dan pembayaran layanan</p>
        </div>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium hover:bg-slate-900 transition-all">
          <Download size={18} /> Export Laporan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Wallet size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Kas Hari Ini</p>
            <p className="text-xl font-bold">Rp 4.250.000</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl"><TrendingUp size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Omzet Bulan Ini</p>
            <p className="text-xl font-bold">Rp 128.900.000</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-xl"><CreditCard size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Fee Nakes Pending</p>
            <p className="text-xl font-bold text-amber-600">Rp 42.100.000</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><CheckCircle2 size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Laba Bersih</p>
            <p className="text-xl font-bold">Rp 54.300.000</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h3 className="font-bold text-slate-800 mb-6 flex justify-between items-center">
            Performa Fee Nakes (IDR)
            <span className="text-xs font-normal text-slate-400">Update per 10 menit</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `Rp${val/1000000}M`} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="fee" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h3 className="font-bold text-slate-800 mb-6">Master Fee per Tindakan</h3>
          <div className="space-y-4">
            {[
              { label: 'Konsultasi Poli Umum', fee: 25000, percentage: '50%', total: 50000 },
              { label: 'Pembersihan Karang Gigi', fee: 150000, percentage: '40%', total: 375000 },
              { label: 'USG Kandungan', fee: 80000, percentage: '40%', total: 200000 },
              { label: 'Injeksi / Tindakan Minor', fee: 15000, percentage: '60%', total: 25000 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all">
                <div>
                  <p className="text-sm font-bold text-slate-700">{item.label}</p>
                  <p className="text-[10px] text-slate-500">Tarif Layanan: Rp {item.total.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-blue-600">Rp {item.fee.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400 font-medium">({item.percentage} Fee Nakes)</p>
                </div>
              </div>
            ))}
            <button className="w-full mt-2 py-2 text-sm text-blue-600 font-bold border-2 border-dashed border-blue-100 rounded-xl hover:bg-blue-50 transition-all">
              + Atur Budget Baru
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingView;
