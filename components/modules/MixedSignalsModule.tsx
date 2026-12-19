'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useAgency } from '@/context/AgencyContext';

export function MixedSignalsModule() {
  const { signals, setSignals } = useAgency();
  const [text, setText] = useState('');
  const [type, setType] = useState('imaginary');

  const addSignal = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSignals([{ id: Date.now(), text, type, note: 'Logged by field agent.' }, ...signals]);
    setText('');
  };

  const badge = {
    green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    red: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    imaginary: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  };

  return (
    <div className="space-y-5">
      <form onSubmit={addSignal} className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row gap-2.5">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Log a suspicious interaction..."
          className="flex-1 bg-[#07060f] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-pink-500"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-[#07060f] border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-200"
        >
          <option value="green">Green Flag</option>
          <option value="red">Red Flag</option>
          <option value="imaginary">Completely Imaginary</option>
        </select>
        <button className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer">
          <Plus className="w-4 h-4" /> LOG
        </button>
      </form>

      <div className="grid gap-3">
        {signals.map((s) => (
          <div key={s.id} className="glass-panel rounded-xl p-4 flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-slate-100">{s.text}</div>
              <div className="text-xs text-slate-400 mt-1">{s.note}</div>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase border shrink-0 ${badge[s.type]}`}>
              {s.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}