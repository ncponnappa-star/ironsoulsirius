// ============================================================
// IRON SOUL — Set Logger
// src/components/workout/SetLogger.tsx
//
// One row per set. Three inputs: weight, reps, effort.
// Tap the checkmark to log. Triggers the rest timer.
// ============================================================

import { useState } from 'react';
import { useAppStore, Effort, SetLog } from '@/store/appStore';

interface SetLoggerProps {
  setKey: string; // e.g. "week1_mon_bench_press_set1"
  setNumber: number;
  totalSets: number;
  suggestedWeight?: number;
  onLogged: (log: SetLog) => void;
}

const EFFORTS: Effort[] = ['Easy', 'Normal', 'Hard'];

export default function SetLogger({
  setKey,
  setNumber,
  totalSets,
  suggestedWeight,
  onLogged,
}: SetLoggerProps) {
  const { state, dispatch } = useAppStore();
  const existing = state.setLogs[setKey] || {};

  const [weight, setWeight] = useState<string>(
    existing.weightKg?.toString() ?? suggestedWeight?.toString() ?? ''
  );
  const [reps, setReps] = useState<string>(
    existing.reps?.toString() ?? ''
  );
  const [effort, setEffort] = useState<Effort | undefined>(existing.effort);

  const isLogged = existing.done === true;
  const canLog =
    weight.trim().length > 0 && reps.trim().length > 0 && effort !== undefined;

  const handleLog = () => {
    if (!canLog) return;
    const weightNum = parseFloat(weight);
    const repsNum = parseInt(reps, 10);
    if (isNaN(weightNum) || isNaN(repsNum)) return;

    dispatch({
      type: 'LOG_SET',
      payload: { key: setKey, field: 'weightKg', value: weightNum },
    });
    dispatch({
      type: 'LOG_SET',
      payload: { key: setKey, field: 'reps', value: repsNum },
    });
    dispatch({
      type: 'LOG_SET',
      payload: { key: setKey, field: 'effort', value: effort },
    });
    dispatch({
      type: 'LOG_SET',
      payload: { key: setKey, field: 'done', value: true },
    });

    onLogged({ weightKg: weightNum, reps: repsNum, effort, done: true });
  };

  return (
    <div
      className={`rounded-md border p-4 transition-colors ${
        isLogged
          ? 'bg-[#1C1C20] border-[#1F1F23] opacity-60'
          : 'bg-[#141417] border-[#27272A]'
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-xs text-[#71717A] uppercase tracking-wider w-12">
          Set {setNumber}
        </div>
        <div className="text-xs text-[#71717A]">/ {totalSets}</div>
        {isLogged && (
          <div className="ml-auto text-xs text-[#15803D] font-medium">
            ✓ Logged
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className="block text-xs text-[#71717A] mb-1">Weight (kg)</label>
          <input
            type="number"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="kg"
            disabled={isLogged}
            className="w-full px-3 py-3 bg-[#0A0A0B] border border-[#27272A] rounded-md text-base text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#B91C1C] disabled:cursor-not-allowed transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs text-[#71717A] mb-1">Reps</label>
          <input
            type="number"
            inputMode="numeric"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            placeholder="reps"
            disabled={isLogged}
            className="w-full px-3 py-3 bg-[#0A0A0B] border border-[#27272A] rounded-md text-base text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#B91C1C] disabled:cursor-not-allowed transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        {EFFORTS.map((e) => (
          <button
            key={e}
            onClick={() => setEffort(e)}
            disabled={isLogged}
            className={`py-2.5 rounded-md border text-sm font-medium transition-colors ${
              effort === e
                ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                : 'bg-[#141417] border-[#27272A] text-[#A1A1AA] hover:border-[#3F3F46]'
            } disabled:cursor-not-allowed`}
          >
            {e}
          </button>
        ))}
      </div>

      <button
        onClick={handleLog}
        disabled={!canLog || isLogged}
        className="w-full py-3 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
      >
        {isLogged ? '✓ Logged' : 'Log set'}
      </button>
    </div>
  );
}