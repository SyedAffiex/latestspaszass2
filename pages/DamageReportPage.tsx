
import React, { useState } from 'react';
import { DamageReport, DamageSeverity, UserRole, DamageStatus } from '../types';
import { LOCATIONS } from '../constants';
import { AlertTriangle, Clock, MapPin, Calendar, ClipboardList, CheckCircle2, RotateCcw } from 'lucide-react';

interface DamageReportPageProps {
  role: UserRole;
  reports: DamageReport[];
  onSubmit: (report: DamageReport) => void;
  onUpdateStatus: (id: string, status: DamageStatus) => void;
}

const DamageReportPage: React.FC<DamageReportPageProps> = ({ role, reports, onSubmit, onUpdateStatus }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    location: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit', hour12: false }),
    assetName: '',
    damageType: '',
    severity: DamageSeverity.LOW
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport: DamageReport = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      reportedBy: role === 'PEGAWAI' ? 'Pegawai Aset (Admin)' : 'Cikgu Mohd Azli',
      status: 'Baru'
    };
    onSubmit(newReport);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Laporan Kerosakan</h2>
          <p className="text-gray-500">Rekod kerosakan aset untuk tindakan penyelenggaraan.</p>
        </div>
        {role === 'GURU' && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200 flex items-center gap-2 active:scale-95"
          >
            <AlertTriangle className="w-5 h-5" />
            Lapor Kerosakan
          </button>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh] animate-in slide-in-from-bottom-4 duration-300">
            <div className="p-6 bg-red-600 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase">Borang Laporan</h3>
                <p className="text-xs font-bold text-red-100 uppercase tracking-widest">Sila isi maklumat kerosakan</p>
              </div>
              <button onClick={() => setShowForm(false)} className="text-white hover:opacity-75 bg-white/20 p-2 rounded-lg transition-colors">
                <Clock className="w-5 h-5 rotate-45" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Lokasi Kejadian</label>
                  <select 
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all font-medium"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  >
                    <option value="">Pilih Lokasi</option>
                    {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Tarikh & Masa</label>
                  <div className="flex gap-2">
                    <input type="date" required className="flex-1 px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                    <input type="time" required className="w-24 px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Nama Aset Terjejas</label>
                <input 
                  type="text" required placeholder="Cth: Projektor Sony EPS-10"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-2 focus:ring-red-500 outline-none transition-all"
                  value={formData.assetName}
                  onChange={(e) => setFormData({...formData, assetName: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Jenis & Perihal Kerosakan</label>
                <textarea 
                  required rows={3} placeholder="Huraikan kerosakan yang berlaku..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-2 focus:ring-red-500 outline-none transition-all resize-none"
                  value={formData.damageType}
                  onChange={(e) => setFormData({...formData, damageType: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Tahap Kritikal</label>
                <div className="flex gap-4">
                  {Object.values(DamageSeverity).map((sev) => (
                    <label key={sev} className={`
                      flex-1 text-center py-3 rounded-xl cursor-pointer border-2 transition-all font-bold text-sm
                      ${formData.severity === sev 
                        ? 'bg-red-50 border-red-500 text-red-700 shadow-inner' 
                        : 'bg-white border-gray-100 text-gray-400 hover:border-red-200'}
                    `}>
                      <input type="radio" className="hidden" name="severity" value={sev} checked={formData.severity === sev} onChange={(e) => setFormData({...formData, severity: e.target.value as any})} />
                      {sev}
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button type="submit" className="w-full py-4 bg-red-600 text-white font-black uppercase tracking-widest rounded-xl hover:bg-red-700 shadow-xl shadow-red-200 transition-all active:scale-[0.98]">
                  Hantar Laporan Rasmi
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="w-full py-2 text-gray-400 font-bold hover:text-gray-600 transition-colors">
                  Batalkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map(report => (
          <div key={report.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
            <div className={`h-2 w-full ${report.severity === DamageSeverity.HIGH ? 'bg-red-500' : report.severity === DamageSeverity.MEDIUM ? 'bg-orange-500' : 'bg-yellow-500'}`}></div>
            <div className="p-6 flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest
                  ${report.severity === DamageSeverity.HIGH ? 'bg-red-100 text-red-700' : 
                    report.severity === DamageSeverity.MEDIUM ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}
                `}>
                  KRITIKAL: {report.severity}
                </div>
                <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter
                  ${report.status === 'Selesai' ? 'bg-green-100 text-green-700' : 
                    report.status === 'Dalam Tindakan' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}
                `}>
                  {report.status}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-black text-gray-900 group-hover:text-red-600 transition-colors">{report.assetName}</h4>
                <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase mt-1">
                  <MapPin className="w-3 h-3" /> {report.location}
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-xs font-bold text-gray-600 leading-relaxed italic">"{report.damageType}"</p>
              </div>

              <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
                <div className="flex items-center gap-2"><Calendar className="w-3 h-3" /> {report.date}</div>
                <div className="flex items-center gap-2"><Clock className="w-3 h-3" /> {report.time}</div>
              </div>
            </div>

            {role === 'PEGAWAI' && report.status !== 'Selesai' && (
              <div className="p-4 bg-slate-50 border-t border-gray-100 flex gap-2">
                {report.status === 'Baru' && (
                  <button 
                    onClick={() => onUpdateStatus(report.id, 'Dalam Tindakan')}
                    className="flex-1 py-2 bg-blue-600 text-white text-[10px] font-black uppercase rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-3 h-3" /> Proses
                  </button>
                )}
                <button 
                  onClick={() => onUpdateStatus(report.id, 'Selesai')}
                  className="flex-1 py-2 bg-green-600 text-white text-[10px] font-black uppercase rounded-xl hover:bg-green-700 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-3 h-3" /> Selesai
                </button>
              </div>
            )}
          </div>
        ))}

        {reports.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-300">
            <AlertTriangle className="w-20 h-20 mb-4 opacity-10" />
            <p className="font-black uppercase tracking-[0.2em]">Tiada Laporan Aktif</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DamageReportPage;
