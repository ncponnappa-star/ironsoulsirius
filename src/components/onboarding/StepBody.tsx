// ============================================================
// IRON SOUL — Onboarding · Step 3: Height & Weight
// src/components/onboarding/StepBody.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore } from '@/store/appStore';

interface StepBodyProps {
  onNext: () => void;
}

export default function StepBody({ onNext }: StepBodyProps) {
  const { state, dispatch } = useAppStore();
  const [height, setHeight] = useState<string>(
    state.onboardData.heightCm?.toString() ?? ''
  );
  const [weight, setWeight] = useState<string>(
    state.onboardData.weightKg?.toString() ?? ''
  );

  const heightNum = parseFloat(height);
  const weightNum = parseFloat(weight);
  const isValid =
    heightNum >= 120 &&
    heightNum <= 230 &&
    weightNum >= 35 &&
    weightNum <= 200;

  const handleNext = () => {
    if (!isValid) return;
    dispatch({
      type: 'UPDATE_ONBOARDING',
      payload: { heightCm: heightNum, weightKg: weightNum },
    });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        Height and weight?
      </h1>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-[#A1A1AA] text-sm mb-2">
            Height (cm)
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="e.g. 175"
            autoFocus
            className="w-full px-4 py-4 bg-[#141417] border border-[#27272A] rounded-md text-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#B91C1C] transition-colors"
          />
        </div>

        <div>
          <label className="block text-[#A1A1AA] text-sm mb-2">
            Weight (kg)
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g. 78"
            className="w-full px-4 py-4 bg-[#141417] border border-[#27272A] rounded-md text-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#B91C1C] transition-colors"
          />
        </div>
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