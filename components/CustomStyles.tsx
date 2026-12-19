export function CustomStyles() {
  return (
    <style>{`
      @keyframes tickerScroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      @keyframes radarSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes pulseGlow {
        0%, 100% { opacity: 0.45; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.04); }
      }
      @keyframes scanline {
        0% { transform: translateY(-100%); }
        100% { transform: translateY(100vh); }
      }
      .animate-ticker {
        display: flex;
        width: max-content;
        animation: tickerScroll 28s linear infinite;
      }
      .animate-ticker:hover {
        animation-play-state: paused;
      }
      .animate-radar {
        animation: radarSpin 10s linear infinite;
      }
      .animate-radar-reverse {
        animation: radarSpin 16s linear infinite reverse;
      }
      .cyber-grid {
        background-size: 36px 36px;
        background-image:
          linear-gradient(to right, rgba(168, 85, 247, 0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 42, 133, 0.05) 1px, transparent 1px);
      }
      .glass-panel {
        background: rgba(10, 15, 30, 0.72);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(168, 85, 247, 0.22);
      }
      .glass-panel-hover:hover {
        border-color: rgba(255, 42, 133, 0.55);
        box-shadow: 0 0 24px rgba(255, 42, 133, 0.14);
      }
      .redacted-bar {
        background: #1e293b;
        color: transparent;
        border-radius: 3px;
        transition: all 0.25s ease;
        cursor: help;
        user-select: none;
      }
      .redacted-bar:hover {
        background: rgba(255, 42, 133, 0.2);
        color: #f8fafc;
      }
    `}</style>
  );
}
