// ============================================================
// IRON SOUL — Onboarding · Step 4: Training Level
// src/components/onboarding/StepLevel.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore, TrainingLevel } from '@/store/appStore';

interface StepLevelProps {
  onNext: () => void;
}

const OPTIONS: { value: TrainingLevel; title: string; description: string }[] = [
  {
    value: 'Beginner',
    title: 'Beginner',
    description: 'Less than 1 year of consistent lifting.',
  },
  {
    value: 'Intermediate',
    title: 'Intermediate',
    description: '1–3 years, comfortable with major lifts.',
  },
  {
    value: 'Advanced',
    title: 'Advanced',
    description: '3+ years, well past beginner gains.',
  },
];

export default function StepLevel({ onNext }: StepLevelProps) {
  const { state, dispatch } = useAppStore();
  const [level, setLevel] = useState<TrainingLevel | null>(
    state.onboardData.level ?? null
  );

  const handleNext = () => {
    if (!level) return;
    dispatch({ type: 'UPDATE_ONBOARDING', payload: { level } });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        Your training level?
      </h1>

      <div className="space-y-3 mb-6">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setLevel(opt.value)}
            className={`w-full text-left p-5 rounded-md border transition-colors ${
              level === opt.value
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
        disabled={!level}
        className="w-full py-4 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
      >
        Continue
      </button>
    </div>
  );
}