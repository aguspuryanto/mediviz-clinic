
import React, { useState } from 'react';
import { AppRole } from '../types';
import { ShieldCheck, Stethoscope, Building2, Lock, Mail, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: AppRole, tenantName: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDummySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default to Clinic Admin for standard form submit
    onLogin(AppRole.CLINIC_ADMIN, 'Klinik Sehat Utama');
  };

  const demoAccounts = [
    { 
      role: AppRole.SUPER_ADMIN, 
      label: 'Super Admin (SaaS)', 
      tenant: 'Mediviz HQ', 
      icon: <ShieldCheck className="text-purple-600" size={20} />,
      desc: 'Kelola Tenant & Billing'
    },
    { 
      role: AppRole.CLINIC_ADMIN, 
      label: 'Admin Klinik', 
      tenant: 'Klinik Sehat Utama', 
      icon: <Building2 className="text-blue-600" size={20} />,
      desc: 'Kelola Nakes & Keuangan'
    },
    { 
      role: AppRole.DOCTOR, 
      label: 'Dokter Pratama', 
      tenant: 'Klinik Sehat Utama', 
      icon: <Stethoscope className="text-emerald-600" size={20} />,
      desc: 'Rekam Medis & EMR'
    },
  ];

  return (
    <div className="min-h-screen w-full flex bg-white font-['Inter']">
      {/* Left Side: Branding & Visuals */}
      <div className="hidden lg:flex w-1/2 bg-blue-600 relative overflow-hidden flex-col justify-between p-12">
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-white mb-12">
            <span className="p-2 bg-white text-blue-600 rounded-lg font-black text-xl shadow-lg">M</span>
            <span className="text-2xl font-bold tracking-tight">Mediviz.</span>
          </div>
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Solusi Digital Untuk <br /> <span className="text-blue-200">Klinik Masa Depan.</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-md leading-relaxed opacity-90">
            Satu platform untuk rekam medis elektronik, integrasi SatuSehat, dan manajemen operasional klinik yang efisien.
          </p>
        </div>

        {/* Abstract Pattern Decor */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-blue-100 text-sm">
          <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20">v2.5 Production</span>
          <span className="opacity-60">© 2024 Mediviz Health Systems</span>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Selamat Datang</h2>
            <p className="text-slate-500">Silahkan masuk ke akun klinik Anda</p>
          </div>

          <form onSubmit={handleDummySubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email / Username</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text"
                  required
                  placeholder="admin@kliniksehat.com"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <a href="#" className="text-xs font-bold text-blue-600 hover:text-blue-700">Lupa Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
            >
              Masuk Sekarang
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-50 px-2 text-slate-400 font-bold tracking-widest">Demo Access Mode</span></div>
          </div>

          {/* Quick Demo Access */}
          <div className="grid grid-cols-1 gap-3">
            {demoAccounts.map((acc, idx) => (
              <button
                key={idx}
                onClick={() => onLogin(acc.role, acc.tenant)}
                className="group flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                    {acc.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700 group-hover:text-blue-600">{acc.label}</p>
                    <p className="text-[10px] text-slate-400 font-medium uppercase">{acc.desc}</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-slate-400">
            Belum punya akun? <a href="#" className="text-blue-600 font-bold hover:underline">Hubungi Tim Mediviz</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
