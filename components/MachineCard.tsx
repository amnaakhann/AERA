
import React from 'react';
import { Machine, MachineStatus } from '../types';
import { Icons } from '../constants';

interface MachineCardProps {
  machine: Machine;
  onDiagnose: (machine: Machine) => void;
}

const MachineCard: React.FC<MachineCardProps> = ({ machine, onDiagnose }) => {
  const getStatusColor = (status: MachineStatus) => {
    switch (status) {
      case MachineStatus.OPERATIONAL: return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5';
      case MachineStatus.WARNING: return 'text-amber-400 border-amber-500/30 bg-amber-500/5';
      case MachineStatus.CRITICAL: return 'text-rose-400 border-rose-500/30 bg-rose-500/5';
      default: return 'text-slate-400 border-slate-500/30 bg-slate-500/5';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
            {machine.name}
          </h3>
          <p className="text-sm text-slate-500">{machine.id} • {machine.location}</p>
        </div>
        <div className={`px-2 py-1 rounded-md text-[10px] font-bold border ${getStatusColor(machine.status)}`}>
          {machine.status}
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {machine.sensors.map((s) => (
          <div key={s.id} className="flex justify-between items-center text-sm">
            <span className="text-slate-400">{s.name}</span>
            <span className="text-white font-medium">
              {s.value} <span className="text-slate-500 text-xs">{s.unit}</span>
            </span>
          </div>
        ))}
      </div>

      <button 
        onClick={() => onDiagnose(machine)}
        className="w-full py-2 bg-slate-800 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-all"
      >
        Run AI Diagnostics
      </button>
    </div>
  );
};

export default MachineCard;
