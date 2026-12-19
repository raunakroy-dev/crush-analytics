'use client';

import { useState } from 'react';
import { useAgency } from '@/context/AgencyContext';

const CHECKS = [
  'Re-read a 3-word text more than 5 times',
  'Checked their Spotify / Last Seen today',
  'Planned a future conversation in the shower',
  'Assumed a random Instagram story was secretly about you',
];

export function DelusionModule() {
  const { delusionScore, setDelusionScore } = useAgency();
  const [checked, setChecked] = useState([0, 1]);

  const toggle = (idx) => {
    const next = checked.includes(idx) ? checked.filter((i) => i !== idx) : [...checked, idx];
    setChecked(next);
    setDelusionScore(Math.min(100, 18 + next.length * 20));
  };

  return (
    <div className="glass-panel rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-mono text-amber-300">DELUSION INDEX</div>
          <h2 className="text-xl font-black mt-1">Overthinking Diagnostic</h2>
        </div>
        <div className="text-3xl font-black font-mono text-pink-400">{delusionScore}%</div>
      </div>

      <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 transition-all"
          style={{ width: `${delusionScore}%` }}
        />
      </div>

      <div className="space-y-2.5">
        {CHECKS.map((item, idx) => (
          <label key={item} className="flex items-center gap-3 p-3 rounded-xl bg-[#07060f]/70 border border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={checked.includes(idx)}
              onChange={() => toggle(idx)}
              className="accent-pink-500 w-4 h-4"
            />
            <span className="text-sm text-slate-300">{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
}