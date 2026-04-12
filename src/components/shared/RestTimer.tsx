// src/components/shared/RestTimer.tsx
import { useAppStore } from '@/store/appStore';
import { useTimer } from '@/hooks/useTimer';

type TimerApi = ReturnType<typeof useTimer>;
interface Props { timer: TimerApi; }

export function RestTimer({ timer }: Props) {
  const { state, dispatch } = useAppStore();
  const { isOpen, close, remaining, total, running, toggle, strokeOffset, circumference, formatTime, setPreset } = timer;

  const phase = remaining <= 0 ? 'done' : remaining <= 10 ? 'warn' : 'normal';
  const ringColor = phase === 'done' ? '#22c55e' : phase === 'warn' ? '#ff6b35' : '#e8ff47';
  const timeColor = phase === 'done' ? 'text-green-400' : phase === 'warn' ? 'text-orange-400' : 'text-white';

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-end justify-center" onClick={close}>
      <div
        className="bg-[#12121f] border border-white/[0.06] rounded-t-[28px] w-full max-w-sm p-6 pb-8 animate-slideUp"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-white/10 rounded-full mx-auto mb-6" />
        <div className="text-center text-xs text-white/30 font-mono tracking-widest uppercase mb-2">REST TIMER</div>

        {/* Ring */}
        <div className="w-44 h-44 mx-auto mb-5 relative flex items-center justify-center">
          <svg viewBox="0 0 180 180" className="absolute inset-0 -rotate-90">
            <circle cx="90" cy="90" r="82" fill="none" stroke="#1a1a2e" strokeWidth="5" />
            <circle cx="90" cy="90" r="82" fill="none" stroke={ringColor} strokeWidth="5" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={strokeOffset}
              style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }} />
          </svg>
          <span className={`font-syne font-extrabold text-5xl ${timeColor}`}>{formatTime(remaining)}</span>
        </div>

        {/* Sound */}
        <div className="flex justify-center mb-4">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SOUND' })}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              state.soundEnabled ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-white/5 border-white/10 text-white/40'
            }`}
          >
            {state.soundEnabled ? '🔔 Sound ON' : '🔕 Sound OFF'}
          </button>
        </div>

        {/* Presets */}
        <div className="flex gap-2 mb-4">
          {[45, 60, 90, 120].map(s => (
            <button
              key={s}
              onClick={() => setPreset(s)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold font-mono border transition-all ${
                total === s ? 'bg-[#e8ff47]/15 border-[#e8ff47]/40 text-[#e8ff47]' : 'bg-white/5 border-white/10 text-white/40'
              }`}
            >
              {s < 60 ? `${s}s` : `${s/60}m`}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-3">
          <button onClick={close} className="flex-1 py-4 rounded-xl bg-white/5 border border-white/10 text-white/50 font-bold text-sm">Skip</button>
          <button onClick={toggle} className="flex-1 py-4 rounded-xl bg-[#e8ff47] text-black font-bold text-sm">
            {running ? 'PAUSE' : remaining <= 0 ? 'RESTART' : 'START'}
          </button>
        </div>
      </div>
    </div>
  );
}
