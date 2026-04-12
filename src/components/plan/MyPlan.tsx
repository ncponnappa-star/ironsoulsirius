// ============================================================
// MY PLAN
// src/components/plan/MyPlan.tsx
// ============================================================
import { useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { PROGRAM_DAYS } from '@/data/programData';
interface Props { onStartWorkout: (i: number) => void; }
export function MyPlan({ onStartWorkout }: Props) {
  const { state } = useAppStore();
  const [week, setWeek] = useState(1);
  const tagColors: Record<string, string> = { push:'bg-red-500/15 text-red-400', pull:'bg-cyan-500/15 text-cyan-400', legs:'bg-purple-500/15 text-purple-400', upper:'bg-orange-500/15 text-orange-400', lower:'bg-green-500/15 text-green-400', cardio:'bg-white/10 text-white/40', rest:'bg-white/5 text-white/20' };
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-syne font-extrabold text-2xl">My 8-Week Plan</h2>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {Array.from({ length: 8 }, (_, i) => (
          <button key={i} onClick={() => setWeek(i+1)} className={`px-4 py-2 rounded-xl text-sm font-bold font-mono whitespace-nowrap border transition-all ${week===i+1?'bg-[#e8ff47]/15 border-[#e8ff47]/40 text-[#e8ff47]':'bg-white/5 border-white/10 text-white/40'}`}>Week {i+1}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {PROGRAM_DAYS.map((day, i) => {
          const done = state.completedDays[`week1_${day.id}`];
          const isToday = i === state.currentWorkoutDay;
          return (
            <button key={day.id} onClick={() => day.id !== 'rest' && onStartWorkout(i)}
              className={`bg-[#12121f] border rounded-2xl p-4 text-left transition-all hover:-translate-y-0.5 relative ${done?'border-green-500/20':isToday?'border-[#e8ff47]/25':'border-white/[0.06]'}`}>
              {done && <span className="absolute top-3 right-3 text-green-400 font-bold text-sm">✓</span>}
              <p className="text-xs font-mono text-white/30 uppercase tracking-wider mb-1">{day.day} · Day {i+1}</p>
              <p className="font-syne font-extrabold text-lg mb-1">{day.name}</p>
              <p className="text-xs text-white/40 leading-snug mb-3">{day.focus}</p>
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-lg ${tagColors[day.tag]}`}>
                {day.tag.toUpperCase()}{isToday?' · TODAY':''}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
