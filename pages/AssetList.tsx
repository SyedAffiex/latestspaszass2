
import React, { useState } from 'react';
import { Asset, AssetStatus } from '../types';
import { 
  Search, 
  Printer, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Trash2, 
  AlertTriangle 
} from 'lucide-react';
import { LOCATIONS, LOCATION_TEACHER_MAP, CLASSES, SPECIAL_ROOMS } from '../constants';

interface AssetListProps {
  assets: Asset[];
  role: 'GURU' | 'PEGAWAI';
  onVerify?: (id: string, status: AssetStatus) => void;
  onDelete?: (id: string) => void;
}

const AssetList: React.FC<AssetListProps> = ({ assets, role, onVerify, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'kelas' | 'bilik_khas' | ''>('');
  const [locationFilter, setLocationFilter] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  
  // Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'REJECT' | 'DELETE' | null;
    asset: Asset | null;
  }>({
    isOpen: false,
    type: null,
    asset: null,
  });

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          asset.teacherName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = locationFilter === '' || asset.location === locationFilter;
    
    let matchesCategory = true;
    if (categoryFilter === 'kelas') {
      matchesCategory = CLASSES.includes(asset.location);
    } else if (categoryFilter === 'bilik_khas') {
      matchesCategory = SPECIAL_ROOMS.includes(asset.location);
    }

    return matchesSearch && matchesLocation && matchesCategory;
  });

  const handlePrint = () => {
    window.print();
  };

  const getOfficerForLocation = (loc: string) => {
    return LOCATION_TEACHER_MAP[loc] || "-";
  };

  const openConfirm = (type: 'REJECT' | 'DELETE', asset: Asset) => {
    setConfirmModal({ isOpen: true, type, asset });
  };

  const closeConfirm = () => {
    setConfirmModal({ isOpen: false, type: null, asset: null });
  };

  const executeAction = () => {
    if (!confirmModal.asset || !confirmModal.type) return;

    if (confirmModal.type === 'REJECT') {
      onVerify?.(confirmModal.asset.id, AssetStatus.REJECTED);
    } else if (confirmModal.type === 'DELETE') {
      onDelete?.(confirmModal.asset.id);
    }
    closeConfirm();
  };

  const availablePlaces = categoryFilter === 'kelas' ? CLASSES : categoryFilter === 'bilik_khas' ? SPECIAL_ROOMS : LOCATIONS;

  return (
    <div className="space-y-6 overflow-x-hidden pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tighter">Cetak Senarai Aset</h2>
          <p className="text-gray-500 text-sm font-medium">Jana borang mengikut lokasi bilik.</p>
        </div>
        <button 
          onClick={handlePrint}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-black transition-all shadow-xl active:scale-[0.98]"
        >
          <Printer className="w-4 h-4" />
          Cetak PDF
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 no-print">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text"
            placeholder="Cari..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select
          className="px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm shadow-sm"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value as any);
            setLocationFilter('');
          }}
        >
          <option value="">Semua Kategori</option>
          <option value="kelas">Kelas</option>
          <option value="bilik_khas">Bilik Khas</option>
        </select>

        <select
          className="px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm shadow-sm"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option value="">Pilih Tempat</option>
          {availablePlaces.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>
      </div>

      {/* Asset Table Container */}
      <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden no-print">
        <div className="overflow-x-auto overflow-y-hidden custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead className="bg-gray-50/50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <tr>
                <th className="px-6 py-5 whitespace-nowrap">Butiran Aset</th>
                <th className="px-6 py-5 whitespace-nowrap text-center">Lokasi</th>
                <th className="px-6 py-5 whitespace-nowrap text-center">Status</th>
                <th className="px-6 py-5 whitespace-nowrap text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAssets.map(asset => (
                <tr key={asset.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-black text-gray-900 text-sm leading-tight">{asset.name}</div>
                    <div className="flex flex-wrap gap-2 mt-1">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-tight">{asset.serialNumber}</span>
                       <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md uppercase ${asset.type === 'Harta Modal' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>
                        {asset.type === 'Harta Modal' ? 'Modal' : 'Rendah'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="text-[11px] font-black text-gray-700 leading-tight uppercase tracking-tight">{asset.location}</div>
                    <div className="text-[10px] font-bold text-gray-400 mt-1 truncate max-w-[150px] mx-auto">{asset.teacherName}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-1.5">
                      {asset.status === AssetStatus.VERIFIED && <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />}
                      {asset.status === AssetStatus.PENDING && <Clock className="w-3.5 h-3.5 text-orange-500" />}
                      {asset.status === AssetStatus.REJECTED && <XCircle className="w-3.5 h-3.5 text-red-500" />}
                      <span className="text-[10px] font-black uppercase tracking-tighter">
                        {asset.status === AssetStatus.VERIFIED ? 'Sah' : asset.status === AssetStatus.PENDING ? 'Proses' : 'Tolak'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => setSelectedAsset(asset)}
                        className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                        aria-label="View details"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                      {role === 'PEGAWAI' && (
                        <>
                          {asset.status === AssetStatus.PENDING && (
                            <>
                              <button 
                                onClick={() => onVerify?.(asset.id, AssetStatus.VERIFIED)}
                                className="p-2.5 text-green-600 hover:bg-green-50 rounded-xl"
                                aria-label="Verify"
                              >
                                <CheckCircle2 className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={() => openConfirm('REJECT', asset)}
                                className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl"
                                aria-label="Reject"
                              >
                                <XCircle className="w-5 h-5" />
                              </button>
                            </>
                          )}
                          <button 
                            onClick={() => openConfirm('DELETE', asset)}
                            className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAssets.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center text-gray-300 italic font-black text-sm uppercase tracking-widest">
                    Tiada data ditemui.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm no-print">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="text-lg font-black uppercase tracking-tighter">Rekod Aset</h3>
              <button onClick={() => setSelectedAsset(null)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 md:p-8 space-y-6">
               <div className="space-y-4">
                  <div className="flex flex-col gap-1 border-b border-gray-100 pb-3">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Lokasi</span>
                    <span className="text-base font-bold text-gray-900">{selectedAsset.location}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-gray-100 pb-3">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pegawai</span>
                    <span className="text-base font-bold text-gray-900">{selectedAsset.teacherName}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-gray-100 pb-3">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Aset</span>
                    <span className="text-base font-bold text-gray-900">{selectedAsset.name}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No. Siri</span>
                    <span className="text-base font-bold text-gray-900">{selectedAsset.serialNumber}</span>
                  </div>
               </div>
               <button 
                  onClick={() => setSelectedAsset(null)}
                  className="w-full py-3.5 bg-gray-900 text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-lg"
                >
                  Tutup
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm no-print">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-200 p-8 text-center">
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${confirmModal.type === 'DELETE' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'}`}>
              <AlertTriangle className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-2">
              {confirmModal.type === 'DELETE' ? 'Sahkan Penghapusan' : 'Sahkan Penolakan'}
            </h3>
            <p className="text-sm text-gray-500 font-medium mb-8">
              Adakah anda pasti untuk {confirmModal.type === 'DELETE' ? 'memadam secara kekal' : 'menolak pendaftaran'} aset 
              <span className="font-bold text-gray-900 block mt-1">{confirmModal.asset?.name}</span>
              Tindakan ini tidak boleh diundur.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={closeConfirm}
                className="py-3.5 bg-gray-100 text-gray-600 font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-gray-200 transition-all"
              >
                Batal
              </button>
              <button 
                onClick={executeAction}
                className={`py-3.5 text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-lg transition-all ${confirmModal.type === 'DELETE' ? 'bg-red-600 hover:bg-red-700' : 'bg-orange-600 hover:bg-orange-700'}`}
              >
                {confirmModal.type === 'DELETE' ? 'Ya, Hapus' : 'Ya, Tolak'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINT TEMPLATE - Hidden except in print */}
      <div className="hidden print:block absolute inset-0 bg-white text-black font-serif z-[9999]">
        <div className="p-8 mx-auto max-w-4xl">
          <div className="text-center mb-6">
            <h1 className="text-lg font-bold uppercase underline">BORANG SENARAI SEMAK DAN REKOD KAWALAN ASET NILAI RENDAH</h1>
            <h2 className="text-base font-bold uppercase mt-1">SMK ZAINAB (2) TAHUN: {new Date().getFullYear()}</h2>
          </div>
          
          <div className="border-2 border-black mb-6 text-sm">
             <div className="flex border-b-2 border-black">
                <div className="w-48 p-2 font-bold uppercase border-r-2 border-black">BILIK/KELAS</div>
                <div className="flex-1 p-2 font-bold uppercase">: {locationFilter || 'SEMUA LOKASI'}</div>
             </div>
             <div className="flex">
                <div className="w-48 p-2 font-bold uppercase border-r-2 border-black">PEGAWAI TANGGUNGJAWAB</div>
                <div className="flex-1 p-2 font-bold uppercase">: {locationFilter ? getOfficerForLocation(locationFilter) : (filteredAssets[0]?.teacherName || '-')}</div>
             </div>
          </div>

          <table className="w-full border-collapse border-2 border-black text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="border-2 border-black p-1.5 text-center w-10 font-bold uppercase">BIL.</th>
                <th className="border-2 border-black p-1.5 text-left font-bold uppercase">JENIS ASET</th>
                <th className="border-2 border-black p-1.5 text-center w-36 font-bold uppercase">NO SIRI</th>
                <th className="border-2 border-black p-1.5 text-left font-bold uppercase">CATATAN</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.length > 0 ? filteredAssets.map((asset, index) => (
                <tr key={asset.id}>
                  <td className="border-2 border-black p-1.5 text-center">{index + 1}</td>
                  <td className="border-2 border-black p-1.5 font-bold">{asset.name}</td>
                  <td className="border-2 border-black p-1.5 text-center">{asset.serialNumber}</td>
                  <td className="border-2 border-black p-1.5 italic">{asset.remarks}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="border-2 border-black p-8 text-center italic">Tiada rekod.</td>
                </tr>
              )}
              {Array.from({ length: Math.max(0, 10 - filteredAssets.length) }).map((_, i) => (
                <tr key={`empty-${i}`}>
                   <td className="border-2 border-black p-4"></td>
                   <td className="border-2 border-black p-4"></td>
                   <td className="border-2 border-black p-4"></td>
                   <td className="border-2 border-black p-4"></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-12 grid grid-cols-3 gap-6">
             {['Disediakan', 'Disemak', 'Disahkan'].map(label => (
               <div key={label} className="text-center space-y-8">
                 <p className="font-bold uppercase text-[9px]">{label} Oleh:</p>
                 <div className="space-y-1">
                   <div className="border-b border-black w-full"></div>
                   <p className="text-[8px] font-bold text-left uppercase">NAMA:</p>
                   <p className="text-[8px] font-bold text-left uppercase">JAWATAN:</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetList;
