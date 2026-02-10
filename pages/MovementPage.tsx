
import React, { useState } from 'react';
import { MovementRequest, UserRole, MovementStatus } from '../types';
import { LOCATIONS, ASSET_TYPES } from '../constants';
import { Move, CheckCircle2, XCircle, Clock, Printer, ShieldCheck } from 'lucide-react';

interface MovementPageProps {
  role: UserRole;
  requests: MovementRequest[];
  onSubmit: (req: MovementRequest) => void;
  onUpdateStatus: (id: string, status: MovementStatus) => void;
}

const MovementPage: React.FC<MovementPageProps> = ({ role, requests, onSubmit, onUpdateStatus }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    assetType: ASSET_TYPES[0],
    serialNumber: '',
    officerName: role === 'PEGAWAI' ? 'Pegawai Aset (Admin)' : 'Cikgu Mohd Azli',
    date: new Date().toISOString().split('T')[0],
    newLocation: '',
    purpose: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: MovementRequest = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      status: 'Menunggu',
      requestedBy: role === 'PEGAWAI' ? 'Pegawai Aset (Admin)' : 'Cikgu Mohd Azli'
    };
    onSubmit(newReq);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Pergerakan Aset</h2>
          <p className="text-gray-500">Urus kebenaran pemindahan dan peminjaman aset sekolah.</p>
        </div>
        {role === 'GURU' && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2 active:scale-95"
          >
            <Move className="w-5 h-5" />
            Mohon Pergerakan
          </button>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh] animate-in zoom-in duration-200">
            <div className="p-6 bg-blue-600 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase">Permohonan Pergerakan</h3>
                <p className="text-xs font-bold text-blue-100 uppercase tracking-widest">Sila lengkapkan butiran borang</p>
              </div>
              <button onClick={() => setShowForm(false)} className="bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Jenis Aset</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.assetType}
                    onChange={(e) => setFormData({...formData, assetType: e.target.value})}
                  >
                    {ASSET_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">No. Siri / No. Daftar</label>
                  <input 
                    type="text" required placeholder="Cth: KPM/SK01/H/24/1"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.serialNumber}
                    onChange={(e) => setFormData({...formData, serialNumber: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Pemohon</label>
                  <input 
                    type="text" className="w-full px-4 py-3 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl font-bold"
                    value={formData.officerName} readOnly
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Tarikh Dicadangkan</label>
                  <input 
                    type="date" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Lokasi Penempatan Baharu</label>
                <select 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.newLocation}
                  onChange={(e) => setFormData({...formData, newLocation: e.target.value})}
                >
                  <option value="">Pilih Lokasi Baharu</option>
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Tujuan / Justifikasi</label>
                <textarea 
                  rows={2} required placeholder="Cth: Penggunaan untuk Bengkel Teknik Menjawab..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  value={formData.purpose}
                  onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                />
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button type="submit" className="w-full py-4 bg-blue-600 text-white font-black uppercase tracking-widest rounded-xl hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-[0.98]">
                  Hantar Permohonan Kelulusan
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="w-full py-2 text-gray-400 font-bold hover:text-gray-600 transition-colors">
                  Batalkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <tr>
                <th className="px-6 py-5">Butiran Aset</th>
                <th className="px-6 py-5 text-center">Lokasi Baru</th>
                <th className="px-6 py-5 text-center">Tarikh</th>
                <th className="px-6 py-5 text-center">Status</th>
                <th className="px-6 py-5 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {requests.map(req => (
                <tr key={req.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-black text-gray-900 text-sm">{req.assetType}</div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase mt-0.5">{req.serialNumber}</div>
                    <div className="text-[10px] font-bold text-blue-500 uppercase mt-1">Oleh: {req.requestedBy}</div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="inline-block px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-600">{req.newLocation}</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-xs font-bold text-gray-500">{req.date}</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter
                      ${req.status === 'Diluluskan' ? 'bg-green-100 text-green-700' : 
                        req.status === 'Ditolak' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}
                    `}>
                      {req.status === 'Diluluskan' && <CheckCircle2 className="w-3 h-3" />}
                      {req.status === 'Ditolak' && <XCircle className="w-3 h-3" />}
                      {req.status === 'Menunggu' && <Clock className="w-3 h-3" />}
                      {req.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    {role === 'PEGAWAI' && req.status === 'Menunggu' ? (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => onUpdateStatus(req.id, 'Diluluskan')}
                          className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all shadow-sm"
                          title="Luluskan"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => onUpdateStatus(req.id, 'Ditolak')}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm"
                          title="Tolak"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      req.status === 'Diluluskan' ? (
                        <button className="inline-flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase hover:bg-blue-50 px-3 py-2 rounded-xl transition-all">
                          <Printer className="w-3 h-3" /> Cetak KEW.PA-9
                        </button>
                      ) : <span className="text-[10px] font-bold text-gray-300 uppercase italic">Tiada Tindakan</span>
                    )}
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-gray-300 italic font-bold text-sm">
                    TIADA REKOD PERMOHONAN PERGERAKAN
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MovementPage;
