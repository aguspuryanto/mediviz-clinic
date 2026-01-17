
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LoginPage from './components/LoginPage';
import { AppRole } from './types';
import TenantManager from './views/TenantManager';
import EncounterView from './views/EncounterView';
import SatuSehatConsole from './views/SatuSehatConsole';
import BillingView from './views/BillingView';
import { Activity, Bell, Search, LogOut } from 'lucide-react';

interface UserState {
  role: AppRole;
  tenantName: string;
  name: string;
}

const DashboardHome = () => (
  <div className="p-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-2">Selamat Pagi, Tim Mediviz!</h2>
          <p className="text-blue-100 mb-8 max-w-md">Ada 12 janji temu hari ini, pastikan semua resource SatuSehat tersinkronisasi dengan baik.</p>
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex-1 text-center">
              <p className="text-xs font-semibold opacity-70 uppercase mb-1">Pasien Antri</p>
              <p className="text-2xl font-bold">04</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex-1 text-center">
              <p className="text-xs font-semibold opacity-70 uppercase mb-1">Selesai</p>
              <p className="text-2xl font-bold">08</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex-1 text-center">
              <p className="text-xs font-semibold opacity-70 uppercase mb-1">Keterisian</p>
              <p className="text-2xl font-bold">65%</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <h3 className="font-bold text-slate-800 mb-4">Antrian Poli Saat Ini</h3>
          <div className="space-y-3">
            {[
              { name: 'Ny. Siti Aminah', poli: 'Umum', status: 'In Progress', time: '09:00' },
              { name: 'Tn. Budi Santoso', poli: 'Gigi', status: 'Waiting', time: '09:30' },
              { name: 'An. Rizky', poli: 'KIA', status: 'Waiting', time: '09:45' },
            ].map((pt, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white border rounded-xl flex items-center justify-center font-bold text-slate-400">
                    {pt.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">{pt.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium">Poli {pt.poli} • {pt.time}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                  pt.status === 'In Progress' ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'
                }`}>
                  {pt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Activity size={18} className="text-emerald-500" /> SatuSehat Health
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-emerald-700">Sync Success Rate</span>
                <span className="text-xs font-bold text-emerald-700">98%</span>
              </div>
              <div className="w-full bg-emerald-200 h-1.5 rounded-full">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 leading-relaxed">
              Semua modul (Patient, Encounter, Condition) berjalan normal. Tidak ada downtime yang terdeteksi dari endpoint Kemenkes.
            </div>
          </div>
        </div>

        <div className="bg-slate-800 text-white p-6 rounded-3xl shadow-xl">
          <h3 className="font-bold mb-4">Pengingat Penting</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 opacity-80">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
              Update master obat KFA sebelum jam 12:00.
            </li>
            <li className="flex items-start gap-2 opacity-80">
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0"></div>
              Verifikasi fee dr. Sastro untuk bulan September.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<UserState | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (role: AppRole, tenantName: string) => {
    setUser({
      role,
      tenantName,
      name: role === AppRole.DOCTOR ? 'Dr. John Doe' : 'Administrator'
    });
    // Set landing tab based on role
    if (role === AppRole.SUPER_ADMIN) {
      setActiveTab('tenants');
    } else if (role === AppRole.DOCTOR) {
      setActiveTab('encounters');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <DashboardHome />;
      case 'tenants': return <TenantManager />;
      case 'encounters': return <EncounterView />;
      case 'satusehat': return <SatuSehatConsole />;
      case 'billing': return <BillingView />;
      case 'patients': return <div className="p-10 text-center text-slate-400 font-medium">Modul Pasien sedang disinkronisasi...</div>;
      default: return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={user.role} 
        tenantName={user.tenantName}
        onLogout={handleLogout}
      />
      
      <main className="ml-64 flex-1">
        <header className="bg-white border-b px-8 py-4 sticky top-0 z-10 flex items-center justify-between shadow-sm">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari pasien, RM, atau dokumen..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800">{user.name}</p>
              <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">{user.role.replace('_', ' ')}</p>
            </div>
            
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 p-2 px-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-semibold text-sm"
            >
              <LogOut size={18} />
              <span className="hidden xl:inline">Keluar</span>
            </button>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
