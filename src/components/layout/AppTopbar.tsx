// src/components/layout/Topbar.tsx
import { useAppStore } from '@/store/appStore';
interface Props { title: string; streak: number; onTimerClick: () => void; onAIClick: () => void; }
export function Topbar({ title, streak, onTimerClick, onAIClick }: Props) {
  return (
    <div className="h-16 bg-[#12121f] border-b border-white/[0.06] flex items-center px-6 gap-4 flex-shrink-0">
      <h1 className="font-syne font-extrabold text-xl tracking-wide">{title}</h1>
      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-[#e8ff47]/15 border border-[#e8ff47]/20 rounded-full px-3 py-1.5 text-[#e8ff47] text-sm font-bold font-mono">
          🔥 <span>{streak}</span>
        </div>
        <button onClick={onAIClick} className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-base hover:bg-white/10 transition-colors">🤖</button>
        <button onClick={onTimerClick} className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-base hover:bg-white/10 transition-colors">⏱️</button>
      </div>
    </div>
  );
}
