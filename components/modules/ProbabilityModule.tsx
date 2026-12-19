'use client';

import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useAgency } from '@/context/AgencyContext';

export function ProbabilityModule() {
  const { probability, setProbability, targetName } = useAgency();
  const [replySpeed, setReplySpeed] = useState(70);
  const [eyeContact, setEyeContact] = useState(65);
  const [memesSent, setMemesSent] = useState(80);

  const recalculate = () => {
    const score = Math.min(99, Math.max(4, Math.round(replySpeed * 0.4 + eyeContact * 0.35 + memesSent * 0.25)));
    setProbability(score);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-xs font-mono text-amber-300">CRUSH PROBABILITY ENGINE</div>
          <h2 className="text-2xl font-black mt-1">Mutual Interest Forecast: {targetName}</h2>
          <p className="text-sm text-slate-400 mt-1">
            {probability > 75 ? 'High alert. Start picking out a wedding playlist.' : probability > 45 ? 'Ambiguous zone. Proceed with controlled sarcasm.' : 'Brace for "tu toh bhai hai" impact.'}
          </p>
        </div>
        <div className="text-center px-6 py-4 rounded-2xl bg-[#07060f] border border-pink-500/30">
          <div className="text-5xl font-black font-mono bg-gradient-to-r from-pink-400 to-amber-300 bg-clip-text text-transparent">
            {probability}%
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-1">CONFIDENCE INTERVAL ±12%</div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-5">
        {[
          { label: 'WhatsApp Reply Speed', val: replySpeed, set: setReplySpeed },
          { label: 'Unexplained Eye Contact', val: eyeContact, set: setEyeContact },
          { label: 'Reels / Memes Shared Weekly', val: memesSent, set: setMemesSent },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs font-mono mb-2">
              <span className="text-slate-300">{item.label}</span>
              <span className="text-amber-300">{item.val}/100</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={item.val}
              onChange={(e) => item.set(Number(e.target.value))}
              className="w-full accent-pink-500 cursor-pointer"
            />
          </div>
        ))}
        <button
          onClick={recalculate}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-amber-500 text-white font-bold text-xs font-mono flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" /> RUN MONTE CARLO SIMULATION
        </button>
      </div>
    </div>
  );
}