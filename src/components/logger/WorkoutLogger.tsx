// src/components/logger/WorkoutLogger.tsx
import { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { PROGRAM_DAYS, PREGYM_MOBILITY } from '@/data/programData';

interface Props { onFinish: () => void; onTimerOpen: (s: number) => void; showToast: (m: string) => void; }

export function WorkoutLogger({ onFinish, onTimerOpen, showToast }: Props) {
  const { state, dispatch } = useAppStore();
  const day = PROGRAM_DAYS[state.currentWorkoutDay] || PROGRAM_DAYS[0];
  const [openExercises, setOpenExercises] = useState<Set<number>>(new Set([0]));
  const [preWorkoutOpen, setPreWorkoutOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    startRef.current = Date.now();
    const interval = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  const toggleEx = (i: number) => setOpenExercises(prev => {
    const next = new Set(prev);
    next.has(i) ? next.delete(i) : next.add(i);
    return next;
  });

  const getLog = (ei: number, si: number) => state.setLogs[`w1_${day.id}_e${ei}_s${si}`] || {};
  const allSetsOfExDone = (ei: number) => Array.from({ length: day.exercises[ei].sets }, (_, s) => getLog(ei, s).done).every(Boolean);

  const doneCount = day.exercises.reduce((acc, ex, ei) => acc + Array.from({ length: ex.sets }, (_, s) => getLog(ei, s).done ? 1 : 0).reduce((a, b) => a + b, 0), 0);
  const totalSets = day.exercises.reduce((a, ex) => a + ex.sets, 0);

  const tagColors: Record<string, string> = { push:'text-red-400', pull:'text-cyan-400', legs:'text-purple-400', upper:'text-orange-400', lower:'text-green-400', cardio:'text-white/50', rest:'text-white/20' };

  return (
    <div className="p-5 max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 mb-4 flex items-start justify-between">
        <div>
          <p className={`text-xs font-mono uppercase tracking-widest mb-1 ${tagColors[day.tag] || 'text-[#e8ff47]'}`}>WEEK 1 · {day.name} DAY</p>
          <h2 className="font-syne font-extrabold text-2xl mb-1">{day.name}</h2>
          <p className="text-sm text-white/50">{day.focus}</p>
          <div className="flex gap-5 mt-3">
            <div><p className="font-mono font-bold text-lg">{doneCount}</p><p className="text-xs text-white/30 uppercase tracking-wider">Sets Done</p></div>
            <div><p className="font-mono font-bold text-lg">{totalSets}</p><p className="text-xs text-white/30 uppercase tracking-wider">Total Sets</p></div>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono font-bold text-2xl text-[#e8ff47]">{formatTime(elapsed)}</p>
          <p className="text-xs text-white/30 mt-1">Elapsed</p>
        </div>
      </div>

      {/* Pre-workout collapsible */}
      <div className="mb-4">
        <button onClick={() => setPreWorkoutOpen(o => !o)} className="w-full bg-gradient-to-r from-purple-500/8 to-cyan-500/5 border border-purple-500/20 rounded-2xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="bg-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-lg">STEP 0–2 · PRE-WORKOUT</span>
            <span className="text-sm font-semibold">Floor Mobility → Cardio → Warm-Up</span>
          </div>
          <span className="text-white/30 text-xs">{preWorkoutOpen ? '▲' : '▼'}</span>
        </button>

        {preWorkoutOpen && (
          <div className="mt-2 bg-[#12121f] border border-white/[0.06] rounded-2xl p-5">
            {/* Step 1: Floor mobility */}
            <p className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-3">🟣 Step 1 — Floor Mobility (10 min)</p>
            <div className="space-y-1 mb-5">
              {PREGYM_MOBILITY.map(phase => (
                <div key={phase.phase}>
                  <p className="text-xs text-white/30 uppercase tracking-wider font-semibold mt-3 mb-2">{phase.phase}</p>
                  {phase.items.map(item => (
                    <div key={item.name} className="flex justify-between items-center px-3 py-2 bg-white/[0.03] rounded-lg">
                      <span className="text-sm">{item.name}</span>
                      <span className="font-mono text-xs text-purple-400 font-bold">{item.badge}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Step 2: Cardio */}
            {day.cardio && (
              <>
                <p className="text-xs font-bold text-green-400 uppercase tracking-wider mb-3">🟢 Step 2 — Cardio Activation (5 min)</p>
                <div className="flex items-center gap-3 p-3 bg-green-500/5 border border-green-500/15 rounded-xl mb-5">
                  <span className="text-2xl">{day.cardio.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{day.cardio.name} <span className="text-green-400 text-xs font-bold">★ RECOMMENDED</span></p>
                    <p className="text-xs text-white/30 mt-0.5">{day.cardio.detail}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-green-400">5 min</span>
                </div>
              </>
            )}

            {/* Step 3: Warmup */}
            <p className="text-xs font-bold text-[#e8ff47] uppercase tracking-wider mb-3">🟡 Step 3 — Warm-Up & Ramp-Up Sets</p>
            <div className="space-y-2">
              {day.warmup.map(item => (
                <div key={item.name} className="flex items-center justify-between p-3 bg-[#e8ff47]/4 border border-[#e8ff47]/10 rounded-xl">
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-white/30 mt-0.5">{item.detail}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#e8ff47] ml-3 whitespace-nowrap">{item.badge}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-white/[0.06]" />
        <span className="text-xs font-bold text-white/30 uppercase tracking-widest">⚡ Step 4 — Working Sets</span>
        <div className="flex-1 h-px bg-white/[0.06]" />
      </div>

      {/* Exercises */}
      <div className="space-y-3">
        {day.exercises.map((ex, ei) => {
          const done = allSetsOfExDone(ei);
          const isOpen = openExercises.has(ei);
          return (
            <div key={ei} className={`bg-[#12121f] border rounded-2xl overflow-hidden transition-all ${done ? 'border-green-500/20' : 'border-white/[0.06]'}`}>
              <button onClick={() => toggleEx(ei)} className="w-full flex items-center gap-4 px-4 py-4">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 ${done ? 'bg-green-500/15 text-green-400' : 'bg-white/5 text-white/40'}`}>
                  {done ? '✓' : ei + 1}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold">{ex.name}</p>
                  <p className="text-xs text-white/30 mt-0.5">{ex.sets} sets · {ex.reps} reps · {ex.rest > 0 ? `${ex.rest}s rest` : 'timed'}</p>
                </div>
                <span className="text-xs text-white/20" style={{ transform: isOpen ? 'rotate(180deg)' : '', transition: 'transform .3s' }}>▼</span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 flex flex-col gap-2">
                  <div className="text-xs text-white/30 italic px-3 py-2 bg-white/[0.03] rounded-lg border-l-2 border-white/10 mb-1">{ex.note}</div>
                  <div className="grid grid-cols-[40px_1fr_1fr_36px] gap-2 px-1">
                    <div /><div className="text-center text-xs text-white/30 font-semibold uppercase tracking-wider">KG</div><div className="text-center text-xs text-white/30 font-semibold uppercase tracking-wider">REPS</div><div />
                  </div>
                  {Array.from({ length: ex.sets }, (_, si) => {
                    const log = getLog(ei, si);
                    const key = `w1_${day.id}_e${ei}_s${si}`;
                    return (
                      <div key={si} className="grid grid-cols-[40px_1fr_1fr_36px] gap-2 items-center">
                        <span className="text-center font-mono text-xs text-white/30">S{si+1}</span>
                        <input type="number" inputMode="decimal" placeholder="kg" defaultValue={log.weight || ''}
                          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-center font-mono text-sm font-bold outline-none focus:border-[#e8ff47]/40 w-full"
                          onChange={e => dispatch({ type: 'LOG_SET', payload: { key, field: 'weight', value: e.target.value } })} />
                        <input type="number" inputMode="numeric" placeholder={ex.reps} defaultValue={log.reps || ''}
                          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-center font-mono text-sm font-bold outline-none focus:border-[#e8ff47]/40 w-full"
                          onChange={e => dispatch({ type: 'LOG_SET', payload: { key, field: 'reps', value: e.target.value } })} />
                        <button
                          onClick={() => {
                            dispatch({ type: 'CHECK_SET', payload: { key, done: !log.done } });
                            if (!log.done) { onTimerOpen(ex.rest || 60); showToast(`Set logged! Rest ${ex.rest || 60}s`); }
                          }}
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center text-sm transition-all ${log.done ? 'bg-green-500/15 border-green-500/40 text-green-400' : 'bg-white/5 border-white/10 text-white/30'}`}
                        >
                          {log.done ? '✓' : '○'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Finish */}
      <button onClick={() => { dispatch({ type: 'FINISH_WORKOUT', payload: { dayId: day.id, dayIndex: state.currentWorkoutDay } }); onFinish(); }}
        className="w-full mt-6 bg-green-500 text-white font-bold py-5 rounded-2xl text-base hover:opacity-90 transition-opacity">
        ✓ COMPLETE WORKOUT
      </button>
    </div>
  );
}
