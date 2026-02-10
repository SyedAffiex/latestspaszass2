
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import AssetList from './pages/AssetList';
import DamageReportPage from './pages/DamageReportPage';
import MovementPage from './pages/MovementPage';
import PrintKewPage from './pages/PrintKewPage';
import SmartAssistant from './components/SmartAssistant';
import { UserRole, Asset, AssetStatus, DamageReport, MovementRequest, DamageStatus, MovementStatus } from './types';
import { MOCK_ASSETS } from './constants';
import { Lock, Package, ShieldCheck, User as UserIcon, Loader2, CloudSync, Wifi, WifiOff } from 'lucide-react';

// SILA GANTIKAN DENGAN URL WEB APP GAS ANDA SELEPAS DEPLOY
const GAS_URL = "https://script.google.com/macros/s/AKfycbxm1joV3egtBCPTxenTIV8ZDALvX27M0IRxJR8aHINUi3a8pWB_AI4bkXEz1bwVpEdgjw/exec";

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [assets, setAssets] = useState<Asset[]>([]);
  const [damageReports, setDamageReports] = useState<DamageReport[]>([]);
  const [movementRequests, setMovementRequests] = useState<MovementRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  
  const [pegawaiPassword, setPegawaiPassword] = useState('');
  const [guruPassword, setGuruPassword] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    setIsLoading(true);
    try {
      if (GAS_URL.includes("AKfycbxm1joV3egtBCPTxenTIV8ZDALvX27M0IRxJR8aHINUi3a8pWB_AI4bkXEz1bwVpEdgjw/exec")) {
        const savedAssets = localStorage.getItem('spas_assets');
        setAssets(savedAssets ? JSON.parse(savedAssets) : MOCK_ASSETS);
        setIsOnline(false);
      } else {
        const response = await fetch(GAS_URL);
        const data = await response.json();
        setAssets(data.assets || []);
        setDamageReports(data.damage || []);
        setMovementRequests(data.movement || []);
        setIsOnline(true);
      }
    } catch (err) {
      console.error("Gagal menyambung ke Cloud:", err);
      setIsOnline(false);
      const savedAssets = localStorage.getItem('spas_assets');
      if (savedAssets) setAssets(JSON.parse(savedAssets));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const syncToCloud = async (action: string, payload: any) => {
    setIsSyncing(true);
    // Simpan ke LocalStorage sebagai backup segera
    localStorage.setItem('spas_assets', JSON.stringify(assets));
    
    try {
      if (!GAS_URL.includes("AKfycbxm1joV3egtBCPTxenTIV8ZDALvX27M0IRxJR8aHINUi3a8pWB_AI4bkXEz1bwVpEdgjw/exec")) {
        await fetch(GAS_URL, {
          method: 'POST',
          mode: 'no-cors',
          body: JSON.stringify({ action, ...payload })
        });
        setIsOnline(true);
      }
    } catch (err) {
      setIsOnline(false);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleAssetSubmit = async (newAsset: Asset) => {
    const updated = [newAsset, ...assets];
    setAssets(updated);
    await syncToCloud("ADD_ASSET", newAsset);
  };

  const handleVerifyAsset = async (id: string, status: AssetStatus) => {
    const updated = assets.map(a => a.id === id ? { ...a, status } : a);
    setAssets(updated);
    await syncToCloud("UPDATE_ASSET_STATUS", { id, status });
  };

  const handleAssetDelete = async (id: string) => {
    const updated = assets.filter(a => a.id !== id);
    setAssets(updated);
    await syncToCloud("DELETE_ASSET", { id });
  };

  const handleDamageReport = async (report: DamageReport) => {
    setDamageReports(prev => [report, ...prev]);
    await syncToCloud("ADD_DAMAGE", report);
  };

  const handleDamageStatusUpdate = async (id: string, status: DamageStatus) => {
    setDamageReports(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    await syncToCloud("UPDATE_DAMAGE_STATUS", { id, status });
  };

  const handleMovementRequest = async (req: MovementRequest) => {
    setMovementRequests(prev => [req, ...prev]);
    await syncToCloud("ADD_MOVEMENT", req);
  };

  const handleMovementStatusUpdate = async (id: string, status: MovementStatus) => {
    setMovementRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    await syncToCloud("UPDATE_MOVEMENT_STATUS", { id, status });
  };

  const handlePegawaiLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pegawaiPassword === 'asetzass2') {
      setRole('PEGAWAI');
      setActiveTab('dashboard');
    } else setError('Katalaluan Pegawai salah.');
  };

  const handleGuruLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (guruPassword === 'dea1144') {
      setRole('GURU');
      setActiveTab('register');
    } else setError('Katalaluan Guru salah.');
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -mr-64 -mt-64 pointer-events-none"></div>
        <div className="w-full max-w-sm space-y-8 relative z-10 animate-in fade-in zoom-in duration-500">
          <div className="text-center space-y-3">
            <div className="inline-flex p-4 bg-blue-600 rounded-[2rem] shadow-2xl mb-2 rotate-3 hover:rotate-0 transition-transform">
              <Package className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter">SPAS V2.0</h1>
            <div className="flex justify-center">
              {isOnline ? (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                  <Wifi className="w-3 h-3 text-green-400" />
                  <span className="text-[9px] font-black text-green-400 uppercase tracking-widest">Cloud Connected</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full">
                  <WifiOff className="w-3 h-3 text-orange-400" />
                  <span className="text-[9px] font-black text-orange-400 uppercase tracking-widest">Local Mode</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl space-y-6">
            {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black text-center rounded-xl uppercase">{error}</div>}
            
            <div className="space-y-4">
              <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Pintu Masuk Guru</h2>
              <form onSubmit={handleGuruLogin} className="space-y-3">
                <input type="password" placeholder="Katalaluan Guru..." className="w-full px-5 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={guruPassword} onChange={(e) => setGuruPassword(e.target.value)} />
                <button type="submit" disabled={isLoading} className="w-full py-4 bg-blue-600 text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-blue-500 disabled:opacity-50">Masuk</button>
              </form>
            </div>

            <div className="relative py-2"><div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-800/60"></span></div><div className="relative flex justify-center text-[9px] font-black tracking-[0.3em]"><span className="bg-[#0b101d] px-4 text-slate-600 uppercase">ATAU</span></div></div>

            <div className="space-y-4">
              <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Pintu Pegawai Aset</h2>
              <form onSubmit={handlePegawaiLogin} className="space-y-3">
                <input type="password" placeholder="Katalaluan Pegawai..." className="w-full px-5 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none" value={pegawaiPassword} onChange={(e) => setPegawaiPassword(e.target.value)} />
                <button type="submit" disabled={isLoading} className="w-full py-4 bg-indigo-600 text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-indigo-500 disabled:opacity-50">Masuk</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (isLoading) return <div className="flex flex-col items-center justify-center h-[60vh] gap-4"><Loader2 className="w-12 h-12 animate-spin text-blue-600" /><p className="font-black uppercase text-xs tracking-widest animate-pulse">Menghubung ke Cloud...</p></div>;
    switch (activeTab) {
      case 'dashboard': return role === 'PEGAWAI' ? <Dashboard assets={assets} /> : <Registration role={role} onAssetSubmit={handleAssetSubmit} />;
      case 'register': return <Registration role={role} onAssetSubmit={handleAssetSubmit} />;
      case 'reports': return <AssetList assets={assets} role={role} onVerify={handleVerifyAsset} onDelete={handleAssetDelete} />;
      case 'damage': return <DamageReportPage role={role} reports={damageReports} onSubmit={handleDamageReport} onUpdateStatus={handleDamageStatusUpdate} />;
      case 'movement': return <MovementPage role={role} requests={movementRequests} onSubmit={handleMovementRequest} onUpdateStatus={handleMovementStatusUpdate} />;
      case 'print-kew': return role === 'PEGAWAI' ? <PrintKewPage assets={assets} /> : <Registration role={role} onAssetSubmit={handleAssetSubmit} />;
      default: return role === 'PEGAWAI' ? <Dashboard assets={assets} /> : <Registration role={role} onAssetSubmit={handleAssetSubmit} />;
    }
  };

  return (
    <Layout role={role} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={() => { setRole(null); setPegawaiPassword(''); setGuruPassword(''); setActiveTab('dashboard'); setError(''); }}>
      {isSyncing && (
        <div className="fixed bottom-6 right-24 z-[100] bg-slate-900 text-white px-4 py-2 rounded-2xl shadow-2xl flex items-center gap-2 border border-slate-700 animate-bounce">
          <CloudSync className="w-4 h-4 text-blue-400" />
          <span className="text-[10px] font-black uppercase tracking-widest">Menyelaras...</span>
        </div>
      )}
      {renderContent()}
      <SmartAssistant assets={assets} role={role} />
    </Layout>
  );
};

export default App;
