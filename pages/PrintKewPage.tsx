
import React, { useState, useMemo } from 'react';
import { KEW_FORMS, LOCATIONS, LOCATION_TEACHER_MAP } from '../constants';
import { Search, Printer, FileDown, FileText, Settings2, Info } from 'lucide-react';
import { Asset, AssetStatus } from '../types';

interface PrintKewPageProps {
  assets: Asset[];
}

const PrintKewPage: React.FC<PrintKewPageProps> = ({ assets }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [selectedForm, setSelectedForm] = useState(KEW_FORMS[2]); // Default KEW.PA-3
  
  // Form Metadata (Inputs for the specific fields in the official forms)
  const [metadata, setMetadata] = useState({
    refNo: 'SMKZASS/AST/2024/001',
    supplierName: 'SYARIKAT PERABOT JAYA SDN BHD',
    supplierAddress: 'NO 12, JALAN INDUSTRI 2, KOTA BHARU',
    purchaseOrderNo: 'PO-99123',
    deliveryNoteNo: 'DO-5521',
    purchaseDate: new Date().toLocaleDateString('ms-MY'),
    receiveDate: new Date().toLocaleDateString('ms-MY'),
    officerName: 'MOHD AZLI BIN OTHMAN',
    officerPost: 'KETUA PEMBANTU TADBIR',
    technicalOfficer: 'NIK AHMAD BIN NIK HASSAN',
    warrantyPeriod: '1 TAHUN',
    price: '150.00',
    category: 'PERABOT',
    subCategory: 'KERUSI PEJABAT'
  });

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchLocation = !locationFilter || asset.location === locationFilter;
      
      // Smart filtering based on form type
      if (selectedForm.code === 'KEW.PA-2') return asset.type === 'Harta Modal' && matchSearch && matchLocation;
      if (selectedForm.code === 'KEW.PA-3') return asset.type === 'Aset Bernilai Rendah' && matchSearch && matchLocation;
      return matchSearch && matchLocation;
    });
  }, [assets, searchTerm, locationFilter, selectedForm]);

  const handlePrint = () => {
    window.print();
  };

  const updateMeta = (field: string, value: string) => {
    setMetadata(prev => ({ ...prev, [field]: value }));
  };

  // Template Renderer for different KEW forms
  const renderOfficialForm = () => {
    const commonHeader = (code: string, lampiran: string) => (
      <div className="flex justify-between items-start mb-6 font-serif">
        <div className="text-[10px] leading-tight italic">
          Pekeliling Perbendaharaan AM 2.2 Lampiran {lampiran}
        </div>
        <div className="text-right">
          <div className="font-bold text-sm">{code}</div>
          <div className="text-[10px]">No. Rujukan: {metadata.refNo}</div>
        </div>
      </div>
    );

    const firstAsset = filteredAssets[0];

    // --- KEW.PA-1 (Acceptance) ---
    if (selectedForm.code === 'KEW.PA-1') {
      return (
        <div className="font-serif text-black p-2">
          {commonHeader('KEW.PA-1', 'A')}
          <h2 className="text-center font-bold text-lg mb-6 uppercase underline">BORANG PENERIMAAN ASET ALIH</h2>
          
          <table className="w-full border-collapse border border-black mb-6 text-xs">
            <tbody>
              <tr>
                <td className="border border-black p-2 w-1/4 font-bold bg-gray-50">Nama & Alamat Pembekal/Agen:</td>
                <td className="border border-black p-2 w-1/4 font-bold bg-gray-50">Jenis Penerimaan:</td>
                <td colSpan={2} className="border border-black p-2 w-1/4 font-bold bg-gray-50 text-center">Pesanan Kerajaan (PK) / Kontrak</td>
                <td colSpan={2} className="border border-black p-2 w-1/4 font-bold bg-gray-50 text-center">Nota Hantaran (DO)</td>
              </tr>
              <tr>
                <td rowSpan={2} className="border border-black p-2 align-top">{metadata.supplierName}<br/>{metadata.supplierAddress}</td>
                <td rowSpan={2} className="border border-black p-2 align-top">Belian Terus</td>
                <td className="border border-black p-2 font-bold bg-gray-50">No Rujukan</td>
                <td className="border border-black p-2 font-bold bg-gray-50">Tarikh</td>
                <td className="border border-black p-2 font-bold bg-gray-50">No Rujukan</td>
                <td className="border border-black p-2 font-bold bg-gray-50">Tarikh</td>
              </tr>
              <tr>
                <td className="border border-black p-2">{metadata.purchaseOrderNo}</td>
                <td className="border border-black p-2">{metadata.purchaseDate}</td>
                <td className="border border-black p-2">{metadata.deliveryNoteNo}</td>
                <td className="border border-black p-2">{metadata.receiveDate}</td>
              </tr>
            </tbody>
          </table>

          <table className="w-full border-collapse border border-black text-[11px]">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-2 text-center w-10">Bil</th>
                <th className="border border-black p-2 text-left">Keterangan Aset Alih</th>
                <th className="border border-black p-2 text-center">Kuantiti</th>
                <th className="border border-black p-2 text-left">Catatan</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.map((asset, i) => (
                <tr key={asset.id}>
                  <td className="border border-black p-2 text-center">{i + 1}</td>
                  <td className="border border-black p-2 font-bold">{asset.name} ({asset.serialNumber})</td>
                  <td className="border border-black p-2 text-center">1 Unit</td>
                  <td className="border border-black p-2 italic">{asset.remarks}</td>
                </tr>
              ))}
              {Array.from({ length: Math.max(0, 10 - filteredAssets.length) }).map((_, i) => (
                <tr key={`pad-${i}`} className="h-8">
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-12 grid grid-cols-2 gap-20 text-xs">
            <div className="space-y-6">
              <div className="border-b border-black w-full pt-10"></div>
              <div>
                <p><strong>(Tandatangan Pegawai Penerima)</strong></p>
                <p>Nama: {metadata.officerName}</p>
                <p>Jawatan: {metadata.officerPost}</p>
                <p>Tarikh: {metadata.receiveDate}</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="border-b border-black w-full pt-10"></div>
              <div>
                <p><strong>(*Tandatangan Pegawai Teknikal)</strong></p>
                <p>Nama: {metadata.technicalOfficer}</p>
                <p>Tarikh: {metadata.receiveDate}</p>
                <p className="italic text-[9px] mt-2">* Jika Perlu</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // --- KEW.PA-7 (Location List) ---
    if (selectedForm.code === 'KEW.PA-7') {
      const locTeacher = locationFilter ? (LOCATION_TEACHER_MAP[locationFilter] || 'GURU KELAS') : 'KETUA UNIT';
      return (
        <div className="font-serif text-black p-4">
          {commonHeader('KEW.PA-7', 'E')}
          <h2 className="text-center font-bold text-lg mb-8 uppercase underline">SENARAI ASET ALIH</h2>
          
          <div className="mb-6 space-y-2 text-sm font-bold">
            <p>BAHAGIAN : SMK ZAINAB (2)</p>
            <p>LOKASI : {locationFilter || 'SEMUA LOKASI'}</p>
          </div>

          <table className="w-full border-collapse border-2 border-black text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="border-2 border-black p-2 text-center w-12 font-bold uppercase">Bil</th>
                <th className="border-2 border-black p-2 text-center w-48 font-bold uppercase">No Siri Pendaftaran</th>
                <th className="border-2 border-black p-2 text-left font-bold uppercase">Keterangan Aset</th>
                <th className="border-2 border-black p-2 text-center w-24 font-bold uppercase">Kuantiti</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.map((asset, i) => (
                <tr key={asset.id}>
                  <td className="border-2 border-black p-2 text-center">{i + 1}</td>
                  <td className="border-2 border-black p-2 text-center font-mono text-[10px]">{asset.serialNumber}</td>
                  <td className="border-2 border-black p-2 font-bold uppercase">{asset.name}</td>
                  <td className="border-2 border-black p-2 text-center">1</td>
                </tr>
              ))}
              {Array.from({ length: Math.max(0, 15 - filteredAssets.length) }).map((_, i) => (
                <tr key={`pad-${i}`} className="h-10">
                  <td className="border-2 border-black p-2"></td>
                  <td className="border-2 border-black p-2"></td>
                  <td className="border-2 border-black p-2"></td>
                  <td className="border-2 border-black p-2"></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-20 grid grid-cols-2 gap-24 text-xs font-bold">
            <div className="space-y-4">
              <p>(a) Disediakan Oleh:</p>
              <div className="border-b-2 border-black w-64 pt-8"></div>
              <p>Tandatangan</p>
              <p>Nama : {metadata.officerName}</p>
              <p>Jawatan : {metadata.officerPost}</p>
              <p>Tarikh : {metadata.receiveDate}</p>
            </div>
            <div className="space-y-4">
              <p>(b) Disahkan Oleh:</p>
              <div className="border-b-2 border-black w-64 pt-8"></div>
              <p>Tandatangan</p>
              <p>Nama : {locTeacher}</p>
              <p>Jawatan : PEGAWAI BERTANGGUNGJAWAB</p>
              <p>Tarikh : {metadata.receiveDate}</p>
            </div>
          </div>
        </div>
      );
    }

    // --- KEW.PA-2 / PA-3 (Registers) ---
    return (
      <div className="font-serif text-black p-2">
        {commonHeader(selectedForm.code, 'A')}
        <h2 className="text-center font-bold text-lg mb-4 uppercase underline">
          {selectedForm.code === 'KEW.PA-2' ? 'DAFTAR HARTA MODAL' : 'DAFTAR ASET ALIH BERNILAI RENDAH'}
        </h2>
        <div className="text-center text-xs italic mb-4">BAHAGIAN A</div>

        <div className="border border-black text-xs">
          <div className="grid grid-cols-2 border-b border-black">
            <div className="border-r border-black p-2 font-bold bg-gray-50">Kod Nasional</div>
            <div className="p-2">-</div>
          </div>
          <div className="grid grid-cols-2 border-b border-black">
            <div className="border-r border-black p-2 font-bold bg-gray-50">Keterangan Aset</div>
            <div className="p-2 font-bold uppercase">{firstAsset?.name || '-'}</div>
          </div>
          <div className="grid grid-cols-2 border-b border-black">
            <div className="border-r border-black p-2 font-bold bg-gray-50">Kategori / Sub Kategori</div>
            <div className="p-2 font-bold uppercase">{metadata.category} / {metadata.subCategory}</div>
          </div>
          <div className="grid grid-cols-2">
            <div className="border-r border-black p-0">
               <div className="p-2 border-b border-black bg-gray-50 font-bold">Harga Perolehan Asal (RM)</div>
               <div className="p-2 border-b border-black bg-gray-50 font-bold">Tarikh Perolehan</div>
               <div className="p-2 border-b border-black bg-gray-50 font-bold">Tarikh Diterima</div>
               <div className="p-2 bg-gray-50 font-bold">Tempoh Jaminan</div>
            </div>
            <div className="p-0">
               <div className="p-2 border-b border-black">{metadata.price}</div>
               <div className="p-2 border-b border-black">{metadata.purchaseDate}</div>
               <div className="p-2 border-b border-black">{metadata.receiveDate}</div>
               <div className="p-2">{metadata.warrantyPeriod}</div>
            </div>
          </div>
          <div className="border-t border-black p-2 bg-gray-50 font-bold">Nama Pembekal Dan Alamat:</div>
          <div className="p-2 italic">{metadata.supplierName}, {metadata.supplierAddress}</div>
        </div>

        <div className="mt-6">
          <h3 className="text-center font-bold text-xs uppercase underline mb-4">PENEMPATAN</h3>
          <table className="w-full border-collapse border border-black text-[10px]">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-2">Lokasi</th>
                <th className="border border-black p-2">Tarikh</th>
                <th className="border border-black p-2">Nama Pegawai</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.slice(0, 5).map(asset => (
                <tr key={asset.id}>
                  <td className="border border-black p-2 text-center font-bold">{asset.location}</td>
                  <td className="border border-black p-2 text-center">{asset.registeredAt}</td>
                  <td className="border border-black p-2 text-center">{asset.teacherName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-end">
          <div className="w-64 text-center">
            <div className="border-b border-black w-full pt-12"></div>
            <p className="text-[10px] font-bold uppercase mt-2">*Tandatangan Ketua Jabatan</p>
            <p className="text-[9px] mt-1 italic">Nama: ................................................</p>
            <p className="text-[9px] mt-1 italic">Jawatan: ................................................</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Pengurusan Laporan KEW.PA</h2>
          <p className="text-gray-500 font-medium">Jana borang rasmi kerajaan yang selari dengan Pekeliling Perbendaharaan.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl hover:bg-black transition-all shadow-xl font-black text-xs tracking-widest active:scale-95"
          >
            <Printer className="w-4 h-4" />
            Cetak Borang Rasmi
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Selector & Settings Sidebar */}
        <div className="lg:col-span-4 space-y-6 no-print">
          <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100">
            <div className="flex items-center gap-2 mb-6 text-blue-600">
              <FileText className="w-5 h-5" />
              <h3 className="text-sm font-black uppercase tracking-widest">Jenis Borang</h3>
            </div>
            <div className="space-y-2 max-h-[40vh] overflow-y-auto pr-1 custom-scrollbar">
              {KEW_FORMS.map(form => (
                <button
                  key={form.code}
                  onClick={() => setSelectedForm(form)}
                  className={`w-full group flex flex-col items-start p-4 rounded-2xl transition-all border text-left
                    ${selectedForm.code === form.code 
                      ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-200' 
                      : 'bg-white border-gray-100 hover:border-blue-200 hover:bg-blue-50/50'}
                  `}
                >
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase mb-1.5
                    ${selectedForm.code === form.code ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}
                  `}>
                    {form.code}
                  </span>
                  <p className={`text-xs font-black leading-tight ${selectedForm.code === form.code ? 'text-white' : 'text-gray-900'}`}>
                    {form.title}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100">
            <div className="flex items-center gap-2 mb-6 text-slate-800">
              <Settings2 className="w-5 h-5" />
              <h3 className="text-sm font-black uppercase tracking-widest">Metadata Laporan</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Nama Pembekal</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                  value={metadata.supplierName}
                  onChange={(e) => updateMeta('supplierName', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">No. DO</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                    value={metadata.deliveryNoteNo}
                    onChange={(e) => updateMeta('deliveryNoteNo', e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">No. PO</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                    value={metadata.purchaseOrderNo}
                    onChange={(e) => updateMeta('purchaseOrderNo', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Pegawai Pemeriksa</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                  value={metadata.officerName}
                  onChange={(e) => updateMeta('officerName', e.target.value)}
                />
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-2xl flex gap-2">
                 <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                 <p className="text-[10px] text-blue-700 font-bold leading-relaxed">
                   Data ini akan dijana secara automatik ke dalam borang {selectedForm.code} untuk cetakan rasmi.
                 </p>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-gray-100 flex flex-wrap gap-4 no-print">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Cari dalam senarai..." 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all min-w-[180px] font-bold text-sm"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              <option value="">Semua Lokasi</option>
              {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          {/* Form Preview Canvas */}
          <div className="bg-white p-8 md:p-16 shadow-2xl border border-gray-100 rounded-[2.5rem] min-h-[1000px] print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none">
            {renderOfficialForm()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintKewPage;
