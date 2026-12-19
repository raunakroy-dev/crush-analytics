'use client';

import {
  Crosshair, HeartPulse, MessageSquareCode, BrainCircuit, Flag,
  Eye, TrendingUp, ShieldAlert, Bot, FileWarning, Flame, ArrowLeft
} from 'lucide-react';
import { useAgency } from '@/context/AgencyContext';

import { ProbabilityModule } from './modules/ProbabilityModule';
import { ChatAutopsyModule } from './modules/ChatAutopsyModule';
import { DelusionModule } from './modules/DelusionModule';
import { MixedSignalsModule } from './modules/MixedSignalsModule';
import { EyeContactModule } from './modules/EyeContactModule';
import { FbiModeModule } from './modules/FbiModeModule';
import { WingmanModule } from './modules/WingmanModule';
import { DamageReportModule } from './modules/DamageReportModule';
import { RejectionSimModule } from './modules/RejectionSimModule';

const NAV_ITEMS = [
  { id: 'probability', label: 'Crush Probability', icon: HeartPulse },
  { id: 'autopsy', label: 'Chat Autopsy', icon: MessageSquareCode },
  { id: 'delusion', label: 'Delusion Index', icon: BrainCircuit },
  { id: 'signals', label: 'Mixed Signals', icon: Flag },
  { id: 'eyecontact', label: 'Eye Contact', icon: Eye },
  { id: 'fbi', label: 'FBI Dossier', icon: ShieldAlert },
  { id: 'wingman', label: 'AI Wingman', icon: Bot },
  { id: 'damage', label: 'Damage Report', icon: FileWarning },
  { id: 'rejection', label: 'Rejection Sim', icon: Flame },
];

export function DashboardShell() {
  const { activeTab, setActiveTab, targetName, setView } = useAgency();

  const renderModule = () => {
    switch (activeTab) {
      case 'probability': return <ProbabilityModule />;
      case 'autopsy': return <ChatAutopsyModule />;
      case 'delusion': return <DelusionModule />;
      case 'signals': return <MixedSignalsModule />;
      case 'eyecontact': return <EyeContactModule />;
      case 'fbi': return <FbiModeModule />;
      case 'wingman': return <WingmanModule />;
      case 'damage': return <DamageReportModule />;
      case 'rejection': return <RejectionSimModule />;
      default: return <ProbabilityModule />;
    }
  };

  return (
    <div className="min-h-screen bg-[#07060f] text-slate-100 cyber-grid flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0b0916]/90 border-b md:border-b-0 md:border-r border-pink-500/20 p-4 flex flex-col gap-4 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 via-rose-500 to-amber-400 flex items-center justify-center">
              <Crosshair className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-sm tracking-wider bg-gradient-to-r from-pink-400 to-amber-300 bg-clip-text text-transparent">
              CRUSH 2.0
            </span>
          </div>
          <button
            onClick={() => setView('landing')}
            className="text-slate-400 hover:text-pink-300 p-1 cursor-pointer"
            title="Back to Landing"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-pink-500/25 to-amber-500/15 border border-pink-500/40 text-pink-200 shadow-lg shadow-pink-950/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-amber-300' : 'text-slate-500'}`} />
                {label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="px-6 py-4 border-b border-pink-500/15 bg-[#0a0814]/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300">
              ACTIVE TARGET
            </span>
            <span className="font-bold text-slate-100">{targetName || 'Unnamed Subject'}</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            LIVE TELEMETRY
          </div>
        </header>

        <main className="flex-1 p-6 max-w-5xl w-full mx-auto">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}