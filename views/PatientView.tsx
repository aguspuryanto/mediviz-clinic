
import React, { useState, useMemo } from 'react';
import { Patient, Encounter, SatuSehatStatus } from '../types';
import { 
  Plus, 
  Search, 
  UserPlus, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  Calendar, 
  Fingerprint,
  User,
  ExternalLink,
  History,
  Stethoscope,
  ChevronRight,
  FileText,
  Clock
} from 'lucide-react';

const MOCK_PATIENTS: Patient[] = [
  { id: '1', nik: '3273012345678901', name: 'Ny. Siti Aminah', birthDate: '1985-05-12', gender: 'F', address: 'Jl. Merdeka No. 10, Bandung', satuSehatId: 'P001234567' },
  { id: '2', nik: '3273012345678902', name: 'Tn. Budi Santoso', birthDate: '1978-11-20', gender: 'M', address: 'Jl. Kebon Jeruk No. 5, Jakarta', satuSehatId: undefined },
  { id: '3', nik: '3273012345678903', name: 'An. Rizky Pratama', birthDate: '2018-02-15', gender: 'M', address: 'Apartemen Green Bay Tower A, Jakarta', satuSehatId: 'P009876543' },
];

const MOCK_ENCOUNTERS: Record<string, Encounter[]> = {
  '1': [
    { id: 'e1', patientId: '1', practitionerId: 'dr1', department: 'POLI_UMUM', status: 'COMPLETED', timestamp: '2024-03-15T09:00:00Z', satuSehatStatus: SatuSehatStatus.SYNCED, diagnosis: 'Essential Hypertension (I10)', procedure: 'Pemeriksaan Fisik Dasar' },
    { id: 'e2', patientId: '1', practitionerId: 'dr1', department: 'POLI_UMUM', status: 'COMPLETED', timestamp: '2023-11-10T10:30:00Z', satuSehatStatus: SatuSehatStatus.SYNCED, diagnosis: 'Common Cold (J00)', procedure: 'Pemberian Nebulizer' },
  ],
  '2': [
    { id: 'e3', patientId: '2', practitionerId: 'dr2', department: 'POLI_GIGI', status: 'COMPLETED', timestamp: '2024-02-20T14:15:00Z', satuSehatStatus: SatuSehatStatus.UNSYNCED, diagnosis: 'Dental Caries (K02.9)', procedure: 'Scaling & Tambal Komposit' },
  ],
  '3': [
    { id: 'e4', patientId: '3', practitionerId: 'dr3', department: 'POLI_KIA', status: 'COMPLETED', timestamp: '2024-01-05T08:45:00Z', satuSehatStatus: SatuSehatStatus.SYNCED, diagnosis: 'Acute Pharyngitis (J02.9)', procedure: 'Imunisasi Booster' },
  ]
};

const PatientView: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    nik: '',
    name: '',
    birthDate: '',
    gender: 'M' as 'M' | 'F',
    address: '',
    satuSehatId: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!/^\d{16}$/.test(formData.nik)) newErrors.nik = 'NIK harus 16 digit angka';
    if (!formData.name.trim()) newErrors.name = 'Nama lengkap wajib diisi';
    if (!formData.birthDate) newErrors.birthDate = 'Tanggal lahir wajib diisi';
    if (!formData.address.trim()) newErrors.address = 'Alamat wajib diisi';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newPatient: Patient = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
    };

    setPatients([newPatient, ...patients]);
    setIsAdding(false);
    setFormData({ nik: '', name: '', birthDate: '', gender: 'M', address: '', satuSehatId: '' });
  };

  const filteredPatients = useMemo(() => {
    return patients.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.nik.includes(searchTerm)
    );
  }, [patients, searchTerm]);

  const selectedPatient = useMemo(() => {
    return patients.find(p => p.id === selectedPatientId);
  }, [patients, selectedPatientId]);

  const history = useMemo(() => {
    if (!selectedPatientId) return [];
    return MOCK_ENCOUNTERS[selectedPatientId] || [];
  }, [selectedPatientId]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Manajemen Pasien</h2>
          <p className="text-slate-500 text-sm">Registrasi dan data rekam medis dasar pasien</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setSelectedPatientId(null); }}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          <UserPlus size={20} /> Registrasi Pasien Baru
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Patient List (Left/Main) */}
        <div className={`${isAdding || selectedPatientId ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4 transition-all duration-300`}>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari NIK atau Nama Pasien..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">
              {filteredPatients.length} Pasien
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Pasien</th>
                    <th className="px-6 py-4">Identitas (NIK)</th>
                    <th className="px-6 py-4">SatuSehat</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPatients.map((patient) => (
                    <tr 
                      key={patient.id} 
                      onClick={() => { setSelectedPatientId(patient.id); setIsAdding(false); }}
                      className={`hover:bg-slate-50/50 transition-colors group cursor-pointer ${selectedPatientId === patient.id ? 'bg-blue-50/50' : ''}`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${patient.gender === 'M' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                            {patient.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-800 text-sm">{patient.name}</p>
                            <p className="text-[10px] text-slate-400 font-medium uppercase">{patient.gender === 'M' ? 'Laki-laki' : 'Perempuan'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded-lg text-slate-600">
                          {patient.nik}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {patient.satuSehatId ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px] uppercase bg-emerald-50 px-2 py-1 rounded-lg w-fit">
                            <CheckCircle2 size={12} /> Synced
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-amber-500 font-bold text-[10px] uppercase bg-amber-50 px-2 py-1 rounded-lg w-fit">
                            <AlertCircle size={12} /> Local Only
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-blue-600 font-bold text-xs hover:underline flex items-center gap-1 ml-auto">
                          Detail <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredPatients.length === 0 && (
                <div className="p-12 text-center">
                  <User className="mx-auto text-slate-200 mb-4" size={48} />
                  <p className="text-slate-400 font-medium">Pasien tidak ditemukan</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Panels (Right) */}
        <div className={`${isAdding || selectedPatientId ? 'lg:col-span-5' : 'hidden'} transition-all duration-300`}>
          {/* Registration Form Panel */}
          {isAdding && (
            <div className="bg-white p-6 rounded-3xl shadow-xl border border-blue-100 animate-in slide-in-from-right duration-300 h-fit sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  <UserPlus size={20} className="text-blue-600" /> Registrasi Baru
                </h3>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                    <Fingerprint size={12} /> NIK (Nomor Induk Kependudukan)
                  </label>
                  <input 
                    type="text" 
                    maxLength={16}
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${errors.nik ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'}`}
                    placeholder="3273xxxxxxxxxxxx"
                    value={formData.nik}
                    onChange={(e) => setFormData({...formData, nik: e.target.value.replace(/\D/g, '')})}
                  />
                  {errors.nik && <p className="text-[10px] text-red-500 font-medium">{errors.nik}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                    <User size={12} /> Nama Lengkap Sesuai KTP
                  </label>
                  <input 
                    type="text" 
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${errors.name ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'}`}
                    placeholder="Contoh: Siti Aminah"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-medium">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                      <Calendar size={12} /> Tanggal Lahir
                    </label>
                    <input 
                      type="date" 
                      className={`w-full p-2.5 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${errors.birthDate ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'}`}
                      value={formData.birthDate}
                      onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Jenis Kelamin</label>
                    <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200">
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, gender: 'M'})}
                        className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${formData.gender === 'M' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
                      >
                        LAKI
                      </button>
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, gender: 'F'})}
                        className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${formData.gender === 'F' ? 'bg-white shadow-sm text-pink-600' : 'text-slate-400'}`}
                      >
                        PR
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                    <MapPin size={12} /> Alamat Domisili
                  </label>
                  <textarea 
                    rows={2}
                    className={`w-full p-2.5 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${errors.address ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'}`}
                    placeholder="Tuliskan alamat lengkap..."
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-100 hover:bg-blue-700 hover:-translate-y-0.5 transition-all mt-4"
                >
                  Simpan & Daftarkan
                </button>
              </form>
            </div>
          )}

          {/* Patient History Panel */}
          {selectedPatientId && selectedPatient && !isAdding && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 animate-in slide-in-from-right duration-300 h-fit sticky top-24 overflow-hidden">
              <div className="bg-slate-800 p-6 text-white">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${selectedPatient.gender === 'M' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                      {selectedPatient.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{selectedPatient.name}</h3>
                      <p className="text-xs opacity-70">NIK: {selectedPatient.nik}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedPatientId(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                    <p className="text-[10px] font-bold uppercase opacity-60">Umur</p>
                    <p className="text-sm font-bold">
                      {new Date().getFullYear() - new Date(selectedPatient.birthDate).getFullYear()} Thn
                    </p>
                  </div>
                  <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                    <p className="text-[10px] font-bold uppercase opacity-60">Goldar</p>
                    <p className="text-sm font-bold">B+</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-6 border-b pb-4">
                  <History size={18} className="text-blue-600" />
                  <h4 className="font-bold text-slate-800">Riwayat Medis (Encounter)</h4>
                </div>

                <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100">
                  {history.length > 0 ? history.map((enc) => (
                    <div key={enc.id} className="relative pl-8">
                      <div className="absolute left-0 top-1 w-6 h-6 bg-white border-2 border-blue-500 rounded-full flex items-center justify-center z-10">
                        <Clock size={12} className="text-blue-500" />
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                            {new Date(enc.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </p>
                          <span className="text-[9px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold uppercase">
                            {enc.department.replace('POLI_', '')}
                          </span>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                            <Stethoscope size={12} className="text-blue-500" /> {enc.diagnosis}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1.5">
                            <FileText size={12} className="text-slate-400" /> {enc.procedure}
                          </p>
                        </div>

                        <button className="w-full py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center gap-1.5">
                          Lihat Detail SOAP <ExternalLink size={10} />
                        </button>
                      </div>
                    </div>
                  )) : (
                    <div className="py-8 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                      <p className="text-xs text-slate-400 italic">Belum ada riwayat kunjungan</p>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t flex flex-col gap-3">
                  <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                    <Plus size={18} /> Buat Kunjungan Baru
                  </button>
                  <p className="text-[10px] text-center text-slate-400 italic">
                    Rekam medis tersinkronisasi dengan SatuSehat Kemenkes
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientView;
