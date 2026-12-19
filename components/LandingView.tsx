'use client';

import { useState } from 'react';
import {
  Crosshair, HeartPulse, MessageSquareCode, BrainCircuit, Flag, Flame,
  ArrowLeft, AlertTriangle, Share2, X, Copy, Check
} from 'lucide-react';
import { useAgency } from '@/context/AgencyContext';

import { ProbabilityModule } from './modules/ProbabilityModule';
import { ChatAutopsyModule } from './modules/ChatAutopsyModule';
import { DelusionModule } from './modules/DelusionModule';
import { MixedSignalsModule } from './modules/MixedSignalsModule';
import { RejectionSimModule } from './modules/RejectionSimModule';

const NAV_ITEMS = [
  { id: 'probability', label: 'Crush Probability', icon: HeartPulse },
  { id: 'autopsy', label: 'Chat Autopsy', icon: MessageSquareCode },
  { id: 'delusion', label: 'Delusion Index', icon: BrainCircuit },
  { id: 'signals', label: 'Mixed Signals', icon: Flag },
  { id: 'rejection', label: 'Rejection Sim', icon: Flame },
];

export function DashboardShell() {
  const { activeTab, setActiveTab, targetName, setView, probability, delusionScore, signals } = useAgency();
  const [showReport, setShowReport] = useState(false);
  const [copied, setCopied] = useState(false);

  const heartbreakRisk = Math.round((delusionScore + (100 - probability)) / 2);
  const verdict =
    heartbreakRisk > 70
      ? 'DEFCON 1: Abort mission & drink water'
      : heartbreakRisk > 45
      ? 'DEFCON 3: Proceed with heavy sarcasm'
      : 'CLEAR SKIES: Ask them for chai already';

  const copySummary = () => {
    const text = `CRUSH ANALYTICS 2.0 // DOSSIER\nTarget: ${targetName || 'Unnamed'}\nCrush Probability: ${probability}%\nDelusion Index: ${delusionScore}%\nHeartbreak Risk: ${heartbreakRisk}%\nVerdict: ${verdict}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderModule = () => {
    switch (activeTab) {
      case 'probability': return <ProbabilityModule />;
      case 'autopsy': return <ChatAutopsyModule />;
      case 'delusion': return <DelusionModule />;
      case 'signals': return <MixedSignalsModule />;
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

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-300">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
              RISK: <span className="font-bold text-rose-400">{heartbreakRisk}%</span>
            </div>
            <button
              onClick={() => setShowReport(true)}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#ff2a85] to-amber-500 hover:from-pink-500 hover:to-amber-400 text-white font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-lg shadow-pink-500/20"
            >
              <Share2 className="w-3.5 h-3.5" />
              EXPORT DOSSIER
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-5xl w-full mx-auto">
          {renderModule()}
        </main>
      </div>

      {/* Shareable Dossier Modal */}
      {showReport && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-2xl p-6 border border-pink-500/40 shadow-2xl shadow-pink-950/50 space-y-5 relative">
            <button
              onClick={() => setShowReport(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="text-[10px] font-mono text-amber-300 tracking-widest">
                TOP SECRET // DELULU REPORT CARD
              </div>
              <h3 className="text-2xl font-black mt-1 bg-gradient-to-r from-pink-400 to-amber-300 bg-clip-text text-transparent">
                {targetName || 'Unnamed Subject'}
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#07060f] border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400">CHANCES</div>
                <div className="text-xl font-black font-mono text-pink-400 mt-1">{probability}%</div>
              </div>
              <div className="p-3 rounded-xl bg-[#07060f] border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400">DELULU</div>
                <div className="text-xl font-black font-mono text-amber-300 mt-1">{delusionScore}%</div>
              </div>
              <div className="p-3 rounded-xl bg-[#07060f] border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400">SIGNALS</div>
                <div className="text-xl font-black font-mono text-emerald-400 mt-1">{signals.length}</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-200">
              <span className="text-amber-300">AGENCY VERDICT:</span> {verdict}
            </div>

            <button
              onClick={copySummary}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ff2a85] via-rose-500 to-amber-500 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'COPIED TO CLIPBOARD!' : 'COPY FOR WHATSAPP / GROUP CHAT'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}