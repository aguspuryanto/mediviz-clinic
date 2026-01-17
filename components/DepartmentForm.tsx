
import React from 'react';

interface DepartmentFormProps {
  deptId: string;
  formData: any;
  onChange: (field: string, value: any) => void;
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({ deptId, formData, onChange }) => {
  const renderCommonFields = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="col-span-2">
        <label className="block text-sm font-medium text-slate-700 mb-1">Keluhan Utama (Anamnesa)</label>
        <textarea 
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none h-20"
          value={formData.subjective || ''}
          onChange={(e) => onChange('subjective', e.target.value)}
          placeholder="Keluhan pasien..."
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Tekanan Darah (mmHg)</label>
        <input 
          type="text" 
          className="w-full p-2 border rounded-md" 
          placeholder="120/80"
          value={formData.bp || ''}
          onChange={(e) => onChange('bp', e.target.value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Nadi (x/mnt)</label>
        <input 
          type="number" 
          className="w-full p-2 border rounded-md" 
          placeholder="80"
          value={formData.hr || ''}
          onChange={(e) => onChange('hr', e.target.value)}
        />
      </div>
    </div>
  );

  switch(deptId) {
    case 'POLI_GIGI':
      return (
        <div className="space-y-4">
          {renderCommonFields()}
          <h3 className="font-bold text-slate-800 border-b pb-1">Pemeriksaan Odontogram</h3>
          <div className="grid grid-cols-8 gap-2">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 mb-1">{18 - i}</span>
                <button 
                  className={`w-8 h-8 border rounded flex items-center justify-center text-xs ${formData[`tooth_${18-i}`] ? 'bg-blue-600 text-white' : 'hover:bg-slate-100'}`}
                  onClick={() => onChange(`tooth_${18-i}`, !formData[`tooth_${18-i}`])}
                >
                  {18-i}
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-slate-700 mb-1">Tindakan Medis Gigi</label>
            <select className="w-full p-2 border rounded-md" onChange={(e) => onChange('dental_procedure', e.target.value)}>
              <option>Pilih Tindakan</option>
              <option>Scaling</option>
              <option>Penambalan Komposit</option>
              <option>Ekstraksi Gigi</option>
            </select>
          </div>
        </div>
      );
    case 'POLI_KIA':
      return (
        <div className="space-y-4">
          {renderCommonFields()}
          <h3 className="font-bold text-slate-800 border-b pb-1">Data Antropometri Anak</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Berat Badan (kg)</label>
              <input type="number" className="w-full p-2 border rounded-md" onChange={(e) => onChange('weight', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tinggi Badan (cm)</label>
              <input type="number" className="w-full p-2 border rounded-md" onChange={(e) => onChange('height', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Lingkar Kepala (cm)</label>
              <input type="number" className="w-full p-2 border rounded-md" onChange={(e) => onChange('head_circum', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Riwayat Imunisasi</label>
            <textarea className="w-full p-2 border rounded-md" placeholder="DPT, Polio, dll..." />
          </div>
        </div>
      );
    default:
      return (
        <div className="space-y-4">
          {renderCommonFields()}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Pemeriksaan Fisik (Objektif)</label>
            <textarea className="w-full p-2 border rounded-md h-24" placeholder="Hasil pemeriksaan fisik..." onChange={(e) => onChange('objective', e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Assesment / Diagnosis</label>
            <input type="text" className="w-full p-2 border rounded-md" placeholder="Diagnosis klinis..." onChange={(e) => onChange('assessment', e.target.value)} />
          </div>
        </div>
      );
  }
};

export default DepartmentForm;
