// ============================================================
// IRON SOUL — Onboarding · Step 6: Days/week + Duration
// src/components/onboarding/StepSchedule.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore, DaysPerWeek, SessionMinutes } from '@/store/appStore';

interface StepScheduleProps {
  onNext: () => void;
}

const DAYS: DaysPerWeek[] = [3, 4, 5, 6];
const MINUTES: SessionMinutes[] = [45, 60, 75];

export default function StepSchedule({ onNext }: StepScheduleProps) {
  const { state, dispatch } = useAppStore();
  const [days, setDays] = useState<DaysPerWeek | null>(
    state.onboardData.daysPerWeek ?? null
  );
  const [minutes, setMinutes] = useState<SessionMinutes | null>(
    state.onboardData.sessionMinutes ?? null
  );

  const isValid = days !== null && minutes !== null;

  const handleNext = () => {
    if (!days || !minutes) return;
    dispatch({
      type: 'UPDATE_ONBOARDING',
      payload: { daysPerWeek: days, sessionMinutes: minutes },
    });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        How often, how long?
      </h1>

      <p className="text-[#A1A1AA] text-sm mb-3">Days per week</p>
      <div className="grid grid-cols-4 gap-2 mb-6">
        {DAYS.map((d) => (
          <button
            key={d}
            onClick={() => setDays(d)}
            className={`py-4 rounded-md border transition-colors text-lg font-semibold ${
              days === d
                ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                : 'bg-[#141417] border-[#27272A] text-[#A1A1AA] hover:border-[#3F3F46]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <p className="text-[#A1A1AA] text-sm mb-3">Minutes per session</p>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {MINUTES.map((m) => (
          <button
            key={m}
            onClick={() => setMinutes(m)}
            className={`py-4 rounded-md border transition-colors text-lg font-semibold ${
              minutes === m
                ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                : 'bg-[#141417] border-[#27272A] text-[#A1A1AA] hover:border-[#3F3F46]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!isValid}
        className="w-full py-4 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
      >
        Continue
      </button>
    </div>
  );
}