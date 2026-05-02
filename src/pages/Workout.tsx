// ============================================================
// IRON SOUL — Workout
// src/pages/Workout.tsx
// ============================================================

import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';
import { Plan, PlannedDay } from '@/features/training-engine/planGenerator';
import SetLogger from '@/components/workout/SetLogger';
import RestTimerInline from '@/components/workout/RestTimerInline';

export default function Workout() {
  const navigate = useNavigate();
  const { dayId } = useParams<{ dayId: string }>();
  const { state, dispatch } = useAppStore();

  const plan = state.plan as unknown as Plan | null;
  const [restSeconds, setRestSeconds] = useState<number | null>(null);

  const day: PlannedDay | null = useMemo(() => {
    if (!plan || !dayId) return null;
    const week = plan.weeks.find((w) => w.weekNumber === state.currentWeek);
    if (!week) return null;
    return week.days.find((d) => d.dayId === dayId) ?? null;
  }, [plan, dayId, state.currentWeek]);

  if (!plan || !day) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] flex flex-col items-center justify-center px-6">
        <p className="text-[#A1A1AA] mb-6">Workout not found.</p>
        <button
          onClick={() => navigate('/app/dashboard')}
          className="px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white rounded-md transition-colors"
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  if (day.kind === 'Rest') {
    return (
      <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold mb-3">Rest day</h1>
        <p className="text-[#A1A1AA] mb-8">Recovery is part of the program.</p>
        <button
          onClick={() => navigate('/app/dashboard')}
          className="px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white rounded-md transition-colors"
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  // Count completed sets for progress
  const totalSets = day.exercises.reduce((sum, e) => sum + e.sets, 0);
  const completedSets = day.exercises.reduce((sum, e) => {
    let count = 0;
    for (let i = 1; i <= e.sets; i++) {
      const key = `week${state.currentWeek}_${day.dayId}_${e.exerciseId}_set${i}`;
      if (state.setLogs[key]?.done) count++;
    }
    return sum + count;
  }, 0);

  const allDone = completedSets === totalSets && totalSets > 0;

  const handleFinish = () => {
    dispatch({ type: 'FINISH_WORKOUT', payload: { dayId: day.dayId } });
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] pb-32">
      {/* ─── Header ─── */}
      <header className="border-b border-[#1F1F23] sticky top-0 bg-[#0A0A0B] z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/app/dashboard')}
            className="text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
          >
            ← Back
          </button>
          <div className="text-center">
            <div className="text-xs text-[#71717A] uppercase tracking-wider">
              {day.label} · Week {state.currentWeek}
            </div>
            <div className="text-sm font-semibold">{day.kind} day</div>
          </div>
          <div className="text-sm text-[#A1A1AA] tabular-nums">
            {completedSets}/{totalSets}
          </div>
        </div>
        <div className="h-0.5 bg-[#1F1F23]">
          <div
            className="h-full bg-[#B91C1C] transition-all duration-300"
            style={{
              width: totalSets > 0 ? `${(completedSets / totalSets) * 100}%` : '0%',
            }}
          />
        </div>
      </header>

      {/* ─── Main ─── */}
      <main className="max-w-3xl mx-auto px-6 py-8 space-y-10">
        {day.exercises.map((exercise, exIdx) => (
          <section key={exercise.exerciseId}>
            <div className="mb-4">
              <div className="text-xs text-[#71717A] uppercase tracking-wider mb-1">
                Exercise {exIdx + 1} of {day.exercises.length}
              </div>
              <h2 className="text-2xl font-bold mb-2">{exercise.name}</h2>
              <div className="text-sm text-[#A1A1AA]">
                {exercise.sets} × {exercise.repMin}-{exercise.repMax} reps · RPE{' '}
                {exercise.targetRpe} · Rest {Math.floor(exercise.restSec / 60)}:
                {(exercise.restSec % 60).toString().padStart(2, '0')}
              </div>
            </div>

            {/* Coach cue */}
            <div className="mb-5 pl-4 border-l-2 border-[#B91C1C]">
              <p className="italic text-[#A1A1AA] text-sm">
                "{exercise.cue}"
              </p>
            </div>

            {/* Set rows */}
            <div className="space-y-2">
              {Array.from({ length: exercise.sets }).map((_, setIdx) => {
                const setNumber = setIdx + 1;
                const setKey = `week${state.currentWeek}_${day.dayId}_${exercise.exerciseId}_set${setNumber}`;
                return (
                  <SetLogger
                    key={setKey}
                    setKey={setKey}
                    setNumber={setNumber}
                    totalSets={exercise.sets}
                    onLogged={() => setRestSeconds(exercise.restSec)}
                  />
                );
              })}
            </div>
          </section>
        ))}

        {/* Finish button */}
        <div className="pt-4">
          <button
            onClick={handleFinish}
            disabled={!allDone}
            className="w-full py-4 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
          >
            {allDone ? 'Finish session' : `${totalSets - completedSets} sets remaining`}
          </button>
        </div>
      </main>

      {/* Rest timer floats above everything when active */}
      {restSeconds !== null && (
        <RestTimerInline
          seconds={restSeconds}
          onComplete={() => setRestSeconds(null)}
          onSkip={() => setRestSeconds(null)}
        />
      )}
    </div>
  );
}