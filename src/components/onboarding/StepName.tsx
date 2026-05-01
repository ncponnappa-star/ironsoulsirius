// ============================================================
// IRON SOUL — Onboarding · Step 1: Name
// src/components/onboarding/StepName.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore } from '@/store/appStore';

interface StepNameProps {
  onNext: () => void;
}

export default function StepName({ onNext }: StepNameProps) {
  const { state, dispatch } = useAppStore();
  const [name, setName] = useState(state.onboardData.name ?? '');

  const isValid = name.trim().length >= 2;

  const handleNext = () => {
    if (!isValid) return;
    dispatch({
      type: 'UPDATE_ONBOARDING',
      payload: { name: name.trim() },
    });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        What's your name?
      </h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleNext()}
        placeholder="Your name"
        autoFocus
        className="w-full px-4 py-4 bg-[#141417] border border-[#27272A] rounded-md text-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#B91C1C] transition-colors"
      />

      <button
        onClick={handleNext}
        disabled={!isValid}
        className="w-full mt-6 py-4 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
      >
        Continue
      </button>
    </div>
  );
}