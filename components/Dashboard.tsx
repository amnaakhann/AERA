
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Icons, INITIAL_MACHINES } from '../constants';
import { MachineStatus } from '../types';

const MOCK_SERIES = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i}:00`,
  efficiency: 85 + Math.random() * 10,
  power: 400 + Math.random() * 50,
}));

const StatCard: React.FC<{ title: string; value: string | number; trend: string; isPositive: boolean }> = ({ title, value, trend, isPositive }) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg shadow-black/20">
    <p className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">{title}</p>
    <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
    <div className={`flex items-center gap-1 text-xs ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
      <span>{isPositive ? '↑' : '↓'}</span>
      <span>{trend}</span>
      <span className="text-slate-500 ml-1 font-normal italic">vs last cycle</span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  // Derive stats from INITIAL_MACHINES
  const totalSystems = INITIAL_MACHINES.length;
  const criticalAlerts = INITIAL_MACHINES.filter(m => 
    m.status === MachineStatus.WARNING || m.status === MachineStatus.CRITICAL
  );
  const pendingAlertsCount = criticalAlerts.length;
  
  // Calculate a mock "Total Output" based on sensor values
  const totalPower = INITIAL_MACHINES.reduce((acc, m) => {
    const powerSensor = m.sensors.find(s => s.unit === 'kW' || s.unit === 'RPM');
    return acc + (powerSensor ? powerSensor.value : 0);
  }, 0);

  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">Facility Overview</h2>
            <p className="text-slate-500 font-mono text-sm tracking-tight">Complex A-F • Real-time Monitoring Active</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1">Data Source</p>
            <p className="text-xs text-blue-400 font-medium">Groq Inference Network</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Systems" value={totalSystems} trend="0%" isPositive={true} />
          <StatCard title="Aggregated RPM" value={`${totalPower.toLocaleString()}`} trend="1.2%" isPositive={true} />
          <StatCard title="Alerts Pending" value={pendingAlertsCount} trend={`${pendingAlertsCount > 0 ? '+'+pendingAlertsCount : '0'}`} isPositive={pendingAlertsCount === 0} />
          <StatCard title="AI Core Uptime" value="99.99%" trend="0.01%" isPositive={true} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="text-lg font-bold text-white">Facility Efficiency Output</h4>
                <p className="text-xs text-slate-500 mt-1">24-hour efficiency trend across sectors</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-400 text-[10px] font-bold border border-blue-600/20 uppercase tracking-tighter animate-pulse">Live Link</span>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_SERIES}>
                  <defs>
                    <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#3b82f6' }}
                    cursor={{ stroke: '#3b82f6', strokeWidth: 1 }}
                  />
                  <Area type="monotone" dataKey="efficiency" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEff)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-lg font-bold text-white">Active Intelligence</h4>
              <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded font-bold">{pendingAlertsCount} ISSUES</span>
            </div>
            
            <div className="space-y-4 flex-1">
              {criticalAlerts.length > 0 ? (
                criticalAlerts.map((machine) => (
                  <div key={machine.id} className="flex gap-4 p-4 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group">
                    <div className="mt-1">
                      <Icons.Warning />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                        {machine.name}
                      </h5>
                      <p className="text-[11px] text-slate-500 mb-2 font-mono">{machine.id} • {machine.location}</p>
                      <div className="flex items-center justify-between">
                         <span className={`text-[10px] font-bold uppercase ${machine.status === MachineStatus.CRITICAL ? 'text-rose-500' : 'text-amber-500'}`}>
                           {machine.status} Detected
                         </span>
                         <button className="text-[10px] text-blue-400 font-bold group-hover:translate-x-1 transition-transform">DIAGNOSE →</button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                  <div className="text-emerald-500 mb-2">
                    <Icons.Success />
                  </div>
                  <p className="text-sm font-medium text-emerald-400">All Systems Nominal</p>
                  <p className="text-[11px] text-slate-500 mt-1">AI agent reporting zero operational anomalies across monitoring mesh.</p>
                </div>
              )}
            </div>

            <button className="w-full mt-6 py-2.5 bg-slate-800/50 border border-slate-800 text-slate-400 rounded-xl text-xs font-bold uppercase tracking-widest hover:text-white hover:bg-slate-800 transition-all">
              Full Maintenance Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
