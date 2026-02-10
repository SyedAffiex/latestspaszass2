
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  FileText, 
  AlertTriangle, 
  Move, 
  Printer, 
  LogOut,
  Menu,
  X,
  User,
  ShieldCheck,
  Package
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, role, onLogout, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const allMenuItems = [
    { id: 'dashboard', label: 'Ringkasan Aset', icon: LayoutDashboard, roles: ['PEGAWAI'] },
    { id: 'register', label: 'Daftar Aset', icon: ClipboardCheck, roles: ['GURU', 'PEGAWAI'] },
    { id: 'reports', label: 'Cetak Senarai Aset', icon: FileText, roles: ['GURU', 'PEGAWAI'] },
    { id: 'damage', label: 'Lapor Kerosakan', icon: AlertTriangle, roles: ['GURU', 'PEGAWAI'] },
    { id: 'movement', label: 'Pergerakan Aset', icon: Move, roles: ['GURU', 'PEGAWAI'] },
    { id: 'print-kew', label: 'Cetak Laporan KEW.PA', icon: Printer, roles: ['PEGAWAI'] },
  ];

  const menuItems = allMenuItems.filter(item => item.roles.includes(role));
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden relative">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-opacity" 
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg shrink-0">
                <Package className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight truncate">SPAS V2.0</h1>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-400 hover:text-white" aria-label="Close menu">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 text-left
                  ${activeTab === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className="font-semibold text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800">
            <div className="flex items-center gap-3 px-4 py-3 mb-4 bg-slate-800/50 rounded-xl overflow-hidden">
              <div className="p-2 bg-slate-700 rounded-full shrink-0">
                {role === 'PEGAWAI' ? <ShieldCheck className="w-5 h-5 text-green-400" /> : <User className="w-5 h-5 text-blue-400" />}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest truncate">Akaun</p>
                <p className="text-sm font-bold truncate">{role === 'PEGAWAI' ? 'Pegawai Aset' : 'Guru / Staf'}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-colors font-bold text-sm"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span>Log Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-16 shrink-0 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 no-print z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleSidebar} 
              className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:block text-sm text-gray-500 font-bold uppercase tracking-wider truncate">
              SMK ZAINAB (2) &bull; SPAS
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="hidden xs:flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-[11px] font-black uppercase tracking-tight">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                {new Date().toLocaleDateString('ms-MY', { day: 'numeric', month: 'short' })}
             </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50/50 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
