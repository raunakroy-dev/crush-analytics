'use client';

import { useState } from 'react';
import { Crosshair, ArrowRight } from 'lucide-react';
import { useAgency } from '@/context/AgencyContext';

const ROASTS = [
  'Bhai, "random question" likhne se koi nahi bachta. Unhe sab pata hai.',
  'Bhej de. Waise bhi izzat toh kab ki ventilator pe hai.',
  'Woh "hi" ka reply 4 din mein dete hain aur tu yeh bhejne chala hai? Himmat ki daad deni padegi.',
  'Is poore situationship ka 90% bojh woh Maggi utha rahi hai.',
  'Bhej de yaar, doston ke group chat mein naye screenshots ki bhari kami hai.',
  'Yeh text cheekh-cheekh ke bol raha hai: "Please mujhe 👍 react kar do."',
  'Delete kar, paani pee, aur padhai kar le. Aaj tera din nahi hai.',
  'Bhej ke dekh—2 ghante baad "haha accha" aayega aur tera poora weekend barbaad.',
  'Itna confidence agar semester exam mein hota toh aaj CGPA 9+ hoti.',
  'Seen pe chhod ke gym mirror selfie daal denge, phir mat rona.',
];

export function LandingView() {
  const { targetName, setTargetName, setView } = useAgency();
  const [draft, setDraft] = useState('');
  const [trial, setTrial] = useState(null);

  const handlePutOnTrial = () => {
    const text = draft.trim() || 'hey, so random question... do you like me or is the maggi just good?';
    const sendVotes = Math.floor(Math.random() * 45) + 25;
    const roast = ROASTS[Math.floor(Math.random() * ROASTS.length)];

    setTrial({
      text,
      sendVotes,
      deleteVotes: 100 - sendVotes,
      roast,
    });
  };

  return (
    <div className="min-h-screen bg-[#08060e] text-slate-100 cyber-grid flex flex-col">
      {/* Top Status Strip */}
      <div className="w-full border-b border-white/10 bg-[#0c0814]/90 px-4 py-2">
        <div className="max-w-xl mx-auto flex items-center gap-2 font-mono text-[11px] text-[#ff3366] overflow-x-auto whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-[#ff3366] shrink-0" />
          <span>OFFLINE MODE · tabs sync live · crowd is simulated · CRUSH ANALYTICS v2.0</span>
        </div>
      </div>

      {/* Agency Header Bar */}
      <header className="w-full border-b border-white/10 px-4 py-3">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Crosshair className="w-4 h-4 text-[#25f487] shrink-0" />
            <span className="font-mono text-xs font-bold tracking-wider text-white truncate">
              CRUSH ANALYTICS 2.0
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-slate-400">
              · ROMANTIC INTELLIGENCE AGENCY
            </span>
          </div>

          <button
            onClick={() => setView('dashboard')}
            className="px-2.5 py-1 rounded-md bg-[#25f487]/10 border border-[#25f487]/40 hover:bg-[#25f487]/20 font-mono text-[10px] text-[#25f487] transition-colors cursor-pointer whitespace-nowrap"
          >
            OPEN TERMINAL →
          </button>
        </div>
      </header>

      {/* Main Centered Column */}
      <main className="flex-1 w-full max-w-xl mx-auto px-5 py-8 flex flex-col justify-center">
        {/* Stacked Headline */}
        <h1 className="font-black tracking-tight leading-[0.95] text-6xl sm:text-7xl select-none">
          <span className="block text-[#25f487]">SEND</span>
          <span className="block mt-1">
            <span className="text-white">or </span>
            <span className="relative inline-block text-[#ff2e6c]">
              DELETE
              <span className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[6px] sm:h-[8px] bg-[#ff2e6c]" />
            </span>
            <span className="text-white">?</span>
          </span>
        </h1>

        <p className="mt-4 text-sm sm:text-base text-[#a59ec2] leading-relaxed">
          Type the text you're scared to send your crush. The crowd votes live. An AI friend roasts you. You decide.
        </p>

        {/* Risky Text Input */}
        <textarea
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="“hey, so random question... do you like me or is the maggi just good?”"
          className="mt-5 w-full bg-[#100c1a] border border-[#2d2542] focus:border-[#25f487] rounded-2xl p-4 text-sm sm:text-base text-slate-100 placeholder:text-slate-500 focus:outline-none resize-none transition-colors"
        />

        {/* Primary Neon Green CTA */}
        <button
          onClick={handlePutOnTrial}
          className="mt-4 w-full py-3.5 rounded-xl bg-[#25f487] hover:bg-[#3bff99] text-[#051a0f] font-extrabold text-sm sm:text-base tracking-wide shadow-[0_0_25px_rgba(37,244,135,0.25)] transition-all cursor-pointer"
        >
          Put it on trial
        </button>

        {/* Trial Status / Result Card */}
        <div className="mt-5 rounded-2xl bg-[#0e0b16] border border-[#28213b] p-5">
          {!trial ? (
            <>
              <h2 className="text-base font-bold text-white">Nothing on trial yet.</h2>
              <p className="mt-1.5 text-sm text-[#9c95b8] leading-relaxed">
                Be the first to confess a text, or jump straight into the full analytics dashboard for{' '}
                <span className="text-[#25f487] font-mono">{targetName || 'your crush'}</span>.
              </p>
            </>
          ) : (
            <div className="space-y-3">
              <div className="text-xs font-mono text-[#ff3366]">LIVE CROWD VERDICT</div>
              <p className="text-sm text-white italic">“{trial.text}”</p>

              {/* Vote Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span className="text-[#25f487]">SEND {trial.sendVotes}%</span>
                  <span className="text-[#ff2e6c]">DELETE {trial.deleteVotes}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#ff2e6c] overflow-hidden">
                  <div
                    className="h-full bg-[#25f487] transition-all duration-500"
                    style={{ width: `${trial.sendVotes}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#161124] border border-white/10 text-xs font-mono text-slate-300">
                <span className="text-[#25f487]">ROAST:</span> {trial.roast}
              </div>
            </div>
          )}

          {/* Direct Bridge into Your 5-Module Dashboard */}
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="text"
              value={targetName}
              onChange={(e) => setTargetName(e.target.value)}
              placeholder="Target Codename (e.g., Canteen Crush)"
              className="flex-1 bg-[#08060e] border border-[#2d2542] rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#ff2e6c]"
            />
            <button
              onClick={() => setView('dashboard')}
              className="px-4 py-2 rounded-lg bg-[#ff2e6c] hover:bg-[#ff477e] text-white font-mono text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
            >
              FULL ANALYTICS
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <p className="mt-6 text-center font-mono text-[11px] text-slate-500 leading-relaxed">
          Entertainment only. Posts stay local to your session. Don't paste real names or numbers.
        </p>
      </main>
    </div>
  );
}