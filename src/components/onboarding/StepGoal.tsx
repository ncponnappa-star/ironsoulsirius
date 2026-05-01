// ============================================================
// IRON SOUL — Onboarding · Step 5: Goal
// src/components/onboarding/StepGoal.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore, Goal } from '@/store/appStore';

interface StepGoalProps {
  onNext: () => void;
}

const OPTIONS: { value: Goal; title: string; description: string }[] = [
  {
    value: 'LeanMuscle',
    title: 'Lean muscle gain',
    description: 'Add muscle while staying lean. Slow, steady weight gain.',
  },
  {
    value: 'FatLoss',
    title: 'Fat loss',
    description: 'Reduce body fat while preserving strength.',
  },
  {
    value: 'Recomp',
    title: 'Body recomposition',
    description: 'Lose fat and add muscle at the same time. Maintenance calories.',
  },
];

export default function StepGoal({ onNext }: StepGoalProps) {
  const { state, dispatch } = useAppStore();
  const [goal, setGoal] = useState<Goal | null>(
    state.onboardData.goal ?? null
  );

  const handleNext = () => {
    if (!goal) return;
    dispatch({ type: 'UPDATE_ONBOARDING', payload: { goal } });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        What's your goal?
      </h1>

      <div className="space-y-3 mb-6">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setGoal(opt.value)}
            className={`w-full text-left p-5 rounded-md border transition-colors ${
              goal === opt.value
                ? 'bg-[#1C1C20] border-[#B91C1C]'
                : 'bg-[#141417] border-[#27272A] hover:border-[#3F3F46]'
            }`}
          >
            <div className="font-semibold text-lg mb-1">{opt.title}</div>
            <div className="text-sm text-[#A1A1AA]">{opt.description}</div>
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!goal}
        className="w-full py-4 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
      >
        Continue
      </button>
    </div>
  );
}