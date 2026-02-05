
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AgentInterface from './components/AgentInterface';
import KnowledgeBase from './components/KnowledgeBase';
import MachineCard from './components/MachineCard';
import ErrorBoundary from './components/ErrorBoundary';
import { INITIAL_MACHINES } from './constants';
import { Machine } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const machines = INITIAL_MACHINES;

  const handleDiagnose = (machine: Machine) => {
    setActiveTab('agent');
    // We could pre-populate the chat here if needed
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'machines':
        return (
          <div className="p-8 h-full overflow-y-auto">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-8">Equipment Inventory</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {machines.map(m => (
                  <MachineCard key={m.id} machine={m} onDiagnose={handleDiagnose} />
                ))}
              </div>
            </div>
          </div>
        );
      case 'knowledge':
        return <KnowledgeBase />;
      case 'agent':
        return <AgentInterface />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 overflow-hidden selection:bg-blue-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 relative overflow-hidden flex flex-col">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-xs uppercase font-bold tracking-[0.2em]">Active Module</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <span className="text-white text-sm font-semibold capitalize">{activeTab}</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <span className="text-xs text-slate-300 font-medium tracking-wide">AI AGENT: READY</span>
            </div>

            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-none">Amna Khan</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Maintenance Lead</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-slate-500 transition-all overflow-hidden">
                <img src="https://picsum.photos/seed/amna/100/100" alt="avatar" className="w-full h-full object-cover opacity-80" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 relative overflow-hidden bg-[radial-gradient(circle_at_50%_0%,_rgba(30,58,138,0.1),_transparent)]">
          <ErrorBoundary>
            {renderContent()}
          </ErrorBoundary>
        </div>
      </main>
    </div>
  );
};

export default App;
