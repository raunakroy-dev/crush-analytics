'use client';

import { useState } from 'react';
import { Microscope } from 'lucide-react';

export function ChatAutopsyModule() {
  const [chat, setChat] = useState('Me: Free for chai after class?\nCrush: hmm dekhte hain 😅');
  const [result, setResult] = useState(null);

  const analyze = () => {
    const lower = chat.toLowerCase();
    const hasDry = /\b(hmm|ok|k|accha|dekhte)\b/.test(lower);
    const hasBro = /\b(bro|bhai|yaar)\b/.test(lower);
    const hasEmoji = /[\u{1F300}-\u{1FAFF}]/u.test(chat);

    setResult({
  dryness: hasDry ? '94% (Drier than a 3-day-old samosa)' : '28% (Suspiciously hydrated)',
  friendzone: hasBro ? 'FATAL ("Bro/Bhai" detected — pack it up)' : 'Low (for now)',
  subtext: hasDry
    ? '"Hmm / dekhte hain" is corporate-speak for "I would rather stare at a wall."'
    : hasEmoji
    ? 'That emoji is doing charity work to keep this chat alive.'
    : 'Short, dry, and typed while they were definitely texting someone else.',
});  };

  return (
    <div className="space-y-5">
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="text-xs font-mono text-amber-300">FORENSIC CHAT AUTOPSY</div>
        <textarea
          rows={5}
          value={chat}
          onChange={(e) => setChat(e.target.value)}
          className="w-full bg-[#07060f] border border-slate-700 rounded-xl p-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-pink-500"
        />
        <button
          onClick={analyze}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-amber-500 text-white font-bold text-xs font-mono flex items-center gap-2 cursor-pointer"
        >
          <Microscope className="w-4 h-4" /> DISSECT CONVERSATION
        </button>
      </div>

      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-panel rounded-xl p-4">
            <div className="text-[10px] font-mono text-slate-400">DRYNESS INDEX</div>
            <div className="text-lg font-bold text-pink-400 mt-1">{result.dryness}</div>
          </div>
          <div className="glass-panel rounded-xl p-4">
            <div className="text-[10px] font-mono text-slate-400">BRO-ZONE THREAT</div>
            <div className="text-lg font-bold text-amber-300 mt-1">{result.friendzone}</div>
          </div>
          <div className="glass-panel rounded-xl p-4">
            <div className="text-[10px] font-mono text-slate-400">DECODED SUBTEXT</div>
            <div className="text-xs text-slate-300 mt-1">{result.subtext}</div>
          </div>
        </div>
      )}
    </div>
  );
}