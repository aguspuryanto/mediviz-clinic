
import React, { useState } from 'react';
import { DEPARTMENTS } from '../constants';
import DepartmentForm from '../components/DepartmentForm';
import { getClinicalSummary } from '../services/geminiService';
import { Sparkles, Save, Activity, HeartPulse, Send } from 'lucide-react';

const EncounterView: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState(DEPARTMENTS[0].id);
  const [formData, setFormData] = useState<any>({
    subjective: '',
    assessment: '',
  });
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateAiInsight = async () => {
    if (!formData.subjective) return;
    setLoadingAi(true);
    const summary = await getClinicalSummary(formData.subjective, formData.assessment || 'Belum diisi');
    setAiSummary(summary || "Gagal memproses.");
    setLoadingAi(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Form Pemeriksaan Medis</h2>
          <p className="text-slate-500">Layanan rawat jalan per poli</p>
        </div>
        <div className="flex gap-2">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setSelectedDept(dept.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                selectedDept === dept.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white text-slate-600 border hover:bg-slate-50'
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <div className="flex items-center gap-3 mb-6 p-4 bg-slate-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700">
                <HeartPulse />
              </div>
              <div>
                <h4 className="font-bold">An. Budi Santoso</h4>
                <p className="text-xs text-slate-500">Laki-laki • 5 thn 2 bln • NIK: 321528xxxxxxx</p>
              </div>
            </div>

            <DepartmentForm 
              deptId={selectedDept} 
              formData={formData} 
              onChange={handleFormChange} 
            />

            <div className="mt-8 flex gap-4 pt-6 border-t">
              <button className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 transition-all">
                <Save size={20} /> Simpan Rekam Medis
              </button>
              <button className="px-6 border py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-50">
                Draft
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
            <Sparkles className="absolute top-4 right-4 opacity-20" size={40} />
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <Sparkles size={18} /> AI Clinical Copilot
            </h3>
            <p className="text-xs opacity-90 mb-6 leading-relaxed">
              Dapatkan ringkasan klinis, saran gaya hidup, dan kemungkinan kode ICD-10 secara otomatis berdasarkan input Anda.
            </p>
            
            {aiSummary ? (
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl text-sm leading-relaxed mb-4 border border-white/20">
                {aiSummary}
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center border-2 border-dashed border-white/30 rounded-xl mb-4">
                <p className="text-xs opacity-60 italic">Belum ada insight</p>
              </div>
            )}

            <button 
              onClick={generateAiInsight}
              disabled={loadingAi || !formData.subjective}
              className="w-full bg-white text-indigo-600 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:bg-indigo-50 transition-all disabled:opacity-50"
            >
              {loadingAi ? 'Menganalisis...' : 'Generate Insight Klinis'}
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Activity size={18} className="text-blue-500" /> SatuSehat Status
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">FHIR Validation</span>
                <span className="text-emerald-500 font-bold">Passed</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Mapping Status</span>
                <span className="text-amber-500 font-bold">In Review</span>
              </div>
              <button className="w-full mt-2 py-2 text-xs bg-slate-50 text-slate-600 rounded-lg font-bold hover:bg-slate-100 flex items-center justify-center gap-2 border border-slate-200">
                <Send size={14} /> Kirim ke SatuSehat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EncounterView;
