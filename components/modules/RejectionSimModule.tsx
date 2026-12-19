'use client';

import { useState } from 'react';
import { Flame } from 'lucide-react';
import { REJECTION_SCENARIOS } from '@/lib/data';

export function RejectionSimModule() {
  const [scenario, setScenario] = useState(REJECTION_SCENARIOS[0]);

  const simulate = () => {
    const next = REJECTION_SCENARIOS[Math.floor(Math.random() * REJECTION_SCENARIOS.length)];
    setScenario(next);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-mono text-amber-300">EMERGENCY REJECTION SIMULATOR</div>
          <h2 className="text-2xl font-black mt-1">{scenario.title}</h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono text-xs">
          ODDS: {scenario.probability}
        </span>
      </div>

      <div className="p-4 rounded-xl bg-[#07060f] border border-pink-500/25 italic text-slate-200">
        {scenario.dialogue}
      </div>

      <div className="grid sm:grid-cols-2 gap-4 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="font-mono text-slate-400">PREDICTED AFTERMATH</div>
          <div className="text-slate-200 mt-1">{scenario.aftermath}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="font-mono text-slate-400">EST. RECOVERY TIME</div>
          <div className="text-amber-300 font-bold mt-1">{scenario.recoveryTime}</div>
        </div>
      </div>

      <button
        onClick={simulate}
        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-amber-500 text-white text-xs font-mono font-bold flex items-center gap-2 cursor-pointer"
      >
        <Flame className="w-4 h-4" /> SIMULATE CONFESSION OUTCOME
      </button>
    </div>
  );
}