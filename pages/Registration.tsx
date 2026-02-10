
import React, { useState, useEffect } from 'react';
import { ASSET_TYPES, LOCATION_TEACHER_MAP, CLASSES, SPECIAL_ROOMS } from '../constants';
import { UserRole, Asset, AssetStatus } from '../types';
import { CheckCircle2, AlertCircle, Upload, FileDown, Plus } from 'lucide-react';

interface RegistrationProps {
  role: UserRole;
  onAssetSubmit: (asset: Asset) => void;
}

const Registration: React.FC<RegistrationProps> = ({ role, onAssetSubmit }) => {
  const [activeMode, setActiveMode] = useState<'single' | 'bulk'>('single');
  const [locationCategory, setLocationCategory] = useState<'kelas' | 'bilik_khas' | ''>('');
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'Aset Bernilai Rendah' as Asset['type'],
    location: '',
    serialNumber: '',
    remarks: '',
    agreed: false
  });

  const [assignedTeacher, setAssignedTeacher] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bulkStatus, setBulkStatus] = useState<string | null>(null);

  useEffect(() => {
    if (formData.location && LOCATION_TEACHER_MAP[formData.location]) {
      setAssignedTeacher(LOCATION_TEACHER_MAP[formData.location]);
    } else {
      setAssignedTeacher('');
    }
  }, [formData.location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreed) return;

    const newAsset: Asset = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      type: formData.type,
      location: formData.location,
      serialNumber: formData.serialNumber || '-',
      remarks: formData.remarks,
      teacherName: assignedTeacher || (role === 'PEGAWAI' ? 'Pegawai Aset (Admin)' : 'Staf Sekolah'),
      registeredAt: new Date().toISOString().split('T')[0],
      status: AssetStatus.PENDING
    };

    onAssetSubmit(newAsset);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({
      name: '',
      type: 'Aset Bernilai Rendah',
      location: '',
      serialNumber: '',
      remarks: '',
      agreed: false
    });
    setLocationCategory('');
  };

  const handleDownloadTemplate = () => {
    const headers = "Nama Aset,Jenis Aset,Lokasi,No Siri,Catatan\n";
    const sample = "Kerusi Plastik,Aset Bernilai Rendah,1 ARIF,-,Baik\n";
    const csvContent = "data:text/csv;charset=utf-8," + headers + sample;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "template_daftar_pukal.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBulkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split("\n").filter(line => line.trim() !== "");
      const assets: Asset[] = [];
      
      for (let i = 1; i < lines.length; i++) {
        const columns = lines[i].split(",").map(c => c.trim());
        if (columns.length >= 4) {
          const loc = columns[2] || 'Bilik Guru';
          assets.push({
            id: Math.random().toString(36).substr(2, 9),
            name: columns[0] || 'Aset Tanpa Nama',
            type: (columns[1] as any) || 'Aset Bernilai Rendah',
            location: loc,
            serialNumber: columns[3] || '-',
            remarks: columns[4] || 'Baik',
            teacherName: LOCATION_TEACHER_MAP[loc] || 'Pegawai Aset (Admin)',
            registeredAt: new Date().toISOString().split('T')[0],
            status: AssetStatus.PENDING
          });
        }
      }

      assets.forEach(asset => onAssetSubmit(asset));
      setBulkStatus(`Berjaya memproses ${assets.length} aset.`);
      setTimeout(() => setBulkStatus(null), 5000);
    };
    reader.readAsText(file);
    e.target.value = ""; 
  };

  const availablePlaces = locationCategory === 'kelas' ? CLASSES : locationCategory === 'bilik_khas' ? SPECIAL_ROOMS : [];

  return (
    <div className="max-w-3xl mx-auto pb-12 overflow-x-hidden">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tighter">Pendaftaran Aset</h2>
          <p className="text-gray-500 text-sm md:text-base font-medium">Sila isi maklumat aset untuk pendaftaran.</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl w-full sm:w-auto">
          <button 
            onClick={() => setActiveMode('single')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all ${activeMode === 'single' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
          >
            Tunggal
          </button>
          <button 
            onClick={() => setActiveMode('bulk')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all ${activeMode === 'bulk' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
          >
            Pukal (CSV)
          </button>
        </div>
      </div>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-sm font-bold">Berjaya dihantar untuk pengesahan.</span>
        </div>
      )}

      {bulkStatus && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 text-blue-700 rounded-2xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="text-sm font-bold">{bulkStatus}</span>
        </div>
      )}

      {activeMode === 'single' ? (
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 space-y-6 md:space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Kategori Lokasi</label>
                <select
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                  value={locationCategory}
                  onChange={(e) => {
                    setLocationCategory(e.target.value as any);
                    setFormData({ ...formData, location: '' });
                  }}
                >
                  <option value="">Pilih Kategori</option>
                  <option value="kelas">Kelas</option>
                  <option value="bilik_khas">Bilik Khas</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Pilih Tempat</label>
                <select
                  required
                  disabled={!locationCategory}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm disabled:opacity-40"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                >
                  <option value="">Pilih Tempat</option>
                  {availablePlaces.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Pegawai Bertanggungjawab</label>
              <div className="w-full px-4 py-3 bg-blue-50 border border-blue-100 rounded-2xl text-blue-700 font-bold text-sm min-h-[50px] flex items-center">
                {assignedTeacher || 'Sila pilih lokasi...'}
              </div>
              {assignedTeacher && (
                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-wider px-1">
                  Tagging Automatik
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Nama Aset</label>
            <input
              required
              type="text"
              placeholder="Contoh: Kerusi, Projektor"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Jenis Aset</label>
              <select
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              >
                {ASSET_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">No. Siri</label>
              <input
                type="text"
                placeholder="S/N: 12345..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                value={formData.serialNumber}
                onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Catatan</label>
            <textarea
              required
              rows={2}
              placeholder="Keadaan semasa aset..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm resize-none"
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            />
          </div>

          <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl">
            <div className="flex items-start gap-3">
              <input
                required
                type="checkbox"
                id="agreement"
                className="mt-1 w-5 h-5 text-blue-600 rounded-lg border-gray-300 cursor-pointer"
                checked={formData.agreed}
                onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
              />
              <label htmlFor="agreement" className="text-xs text-orange-900 leading-relaxed font-bold">
                Saya mengesahkan maklumat pendaftaran ini adalah benar.
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-black uppercase tracking-widest py-4 px-6 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 active:scale-[0.98]"
          >
            <Plus className="w-5 h-5 shrink-0" />
            Hantar Pendaftaran
          </button>
        </form>
      ) : (
        <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 space-y-8 text-center">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <h3 className="text-lg md:text-xl font-black text-gray-900 uppercase">Muat Naik CSV</h3>
            <p className="text-gray-500 text-sm font-medium">Daftar banyak aset sekaligus.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button 
              onClick={handleDownloadTemplate}
              className="p-5 border-2 border-dashed border-gray-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all flex flex-col items-center gap-2"
            >
              <FileDown className="w-6 h-6 text-blue-500" />
              <p className="font-black text-[10px] uppercase text-gray-900">Download Template</p>
            </button>

            <label className="p-5 border-2 border-dashed border-gray-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all flex flex-col items-center gap-2 cursor-pointer">
              <Upload className="w-6 h-6 text-blue-500" />
              <p className="font-black text-[10px] uppercase text-gray-900">Upload CSV</p>
              <input type="file" accept=".csv" className="hidden" onChange={handleBulkUpload} />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default Registration;
