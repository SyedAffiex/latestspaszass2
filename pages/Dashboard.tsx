
import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { Asset, AssetStatus } from '../types';
import { Package, ShieldCheck, AlertCircle, Filter } from 'lucide-react';
import { LOCATIONS, ASSET_TYPES } from '../constants';

interface DashboardProps {
  assets: Asset[];
}

const Dashboard: React.FC<DashboardProps> = ({ assets }) => {
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    status: ''
  });

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchLocation = !filters.location || asset.location === filters.location;
      const matchType = !filters.type || asset.type === filters.type;
      const matchStatus = !filters.status || asset.status === filters.status;
      return matchLocation && matchType && matchStatus;
    });
  }, [assets, filters]);

  const stats = useMemo(() => {
    const total = filteredAssets.length;
    const verified = filteredAssets.filter(a => a.status === AssetStatus.VERIFIED).length;
    const pending = filteredAssets.filter(a => a.status === AssetStatus.PENDING).length;
    const rejected = filteredAssets.filter(a => a.status === AssetStatus.REJECTED).length;

    return [
      { label: 'Jumlah', value: total, icon: Package, color: 'bg-blue-600' },
      { label: 'Disah', value: verified, icon: ShieldCheck, color: 'bg-green-600' },
      { label: 'Proses', value: pending, icon: AlertCircle, color: 'bg-orange-600' },
      { label: 'Tolak', value: rejected, icon: AlertCircle, color: 'bg-red-600' },
    ];
  }, [filteredAssets]);

  const typeData = useMemo(() => [
    { name: 'Modal', value: filteredAssets.filter(a => a.type === 'Harta Modal').length, color: '#4f46e5' },
    { name: 'Rendah', value: filteredAssets.filter(a => a.type === 'Aset Bernilai Rendah').length, color: '#06b6d4' }
  ], [filteredAssets]);

  const locationData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredAssets.forEach(a => {
      counts[a.location] = (counts[a.location] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [filteredAssets]);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tighter">Ringkasan Aset</h2>
          <p className="text-gray-500 text-sm font-medium">Analisis data masa nyata.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 md:gap-3 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto custom-scrollbar">
          <div className="flex items-center gap-2 px-3 border-r border-gray-100 shrink-0">
            <Filter className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tapis</span>
          </div>
          <select 
            className="text-xs bg-transparent border-none focus:ring-0 cursor-pointer font-bold shrink-0"
            value={filters.location}
            onChange={(e) => setFilters({...filters, location: e.target.value})}
          >
            <option value="">Lokasi</option>
            {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select 
            className="text-xs bg-transparent border-none focus:ring-0 cursor-pointer font-bold shrink-0"
            value={filters.type}
            onChange={(e) => setFilters({...filters, type: e.target.value})}
          >
            <option value="">Jenis</option>
            {ASSET_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-4 md:p-5 rounded-3xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <div className={`p-1.5 md:p-2 ${stat.color} text-white rounded-xl shrink-0`}>
                <stat.icon className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <span className="text-xl md:text-2xl font-black text-gray-900">{stat.value}</span>
            </div>
            <p className="text-[10px] md:text-xs text-gray-500 font-black uppercase tracking-widest truncate">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2 bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <h3 className="text-sm font-black text-gray-900 mb-6 uppercase tracking-widest flex items-center gap-2">
            Top 6 Lokasi Terbanyak
          </h3>
          <div className="h-[280px] md:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationData} layout="vertical" margin={{ left: -10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 700 }} width={100} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 6, 6, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-black text-gray-900 mb-6 uppercase tracking-widest">Kategori Aset</h3>
          <div className="h-[220px] md:h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-xl md:text-2xl font-black text-gray-900">{filteredAssets.length}</p>
              <p className="text-[9px] uppercase font-black text-gray-400 leading-tight">Unit</p>
            </div>
          </div>
          
          <div className="mt-6 space-y-2">
            {typeData.map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-2 truncate">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: t.color }}></div>
                  <span className="text-[10px] font-black text-gray-600 uppercase tracking-tight truncate">{t.name}</span>
                </div>
                <span className="text-[10px] font-black text-gray-900 shrink-0">{t.value} Unit</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
