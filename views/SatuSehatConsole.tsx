
import React, { useState } from 'react';
import { Activity, CheckCircle, Clock, AlertTriangle, RefreshCw } from 'lucide-react';
import { SATU_SEHAT_MODULES } from '../constants';
import { SatuSehatStatus } from '../types';

const SatuSehatConsole: React.FC = () => {
  const [syncing, setSyncing] = useState<string | null>(null);

  const simulateSync = (module: string) => {
    setSyncing(module);
    setTimeout(() => setSyncing(null), 1500);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">SatuSehat Integration Hub</h2>
          <p className="text-slate-500">Konektivitas HL7 FHIR dengan platform SatuSehat Kemenkes</p>
        </div>
        <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          Connected to Production
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Resource', value: '1.242', icon: <Activity className="text-blue-500" /> },
          { label: 'Synced', value: '1.102', icon: <CheckCircle className="text-emerald-500" /> },
          { label: 'Pending', value: '128', icon: <Clock className="text-amber-500" /> },
          { label: 'Errors', value: '12', icon: <AlertTriangle className="text-red-500" /> },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
          <h3 className="font-semibold text-slate-800">Resource Mapping Status</h3>
          <button className="text-sm text-blue-600 font-medium flex items-center gap-1">
            <RefreshCw size={14} /> Sinkronisasi Masal
          </button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3 font-semibold">FHIR Module</th>
              <th className="px-6 py-3 font-semibold">Resource Type</th>
              <th className="px-6 py-3 font-semibold">Last Sync</th>
              <th className="px-6 py-3 font-semibold">Status</th>
              <th className="px-6 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {SATU_SEHAT_MODULES.map((module) => (
              <tr key={module} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">{module}</td>
                <td className="px-6 py-4">
                  <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">
                    {module.charAt(0).toUpperCase() + module.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">2 menit yang lalu</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    module === 'Condition' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {module === 'Condition' ? 'Partial Sync' : 'Active'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    disabled={syncing === module}
                    onClick={() => simulateSync(module)}
                    className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
                  >
                    {syncing === module ? <RefreshCw className="animate-spin" size={16} /> : 'Sync Now'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SatuSehatConsole;
