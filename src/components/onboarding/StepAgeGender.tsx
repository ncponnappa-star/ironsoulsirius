// ============================================================
// IRON SOUL — Onboarding · Step 2: Age & Gender
// src/components/onboarding/StepAgeGender.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore, Gender } from '@/store/appStore';

interface StepAgeGenderProps {
  onNext: () => void;
}

export default function StepAgeGender({ onNext }: StepAgeGenderProps) {
  const { state, dispatch } = useAppStore();
  const [age, setAge] = useState<string>(
    state.onboardData.age?.toString() ?? ''
  );
  const [gender, setGender] = useState<Gender | null>(
    state.onboardData.gender ?? null
  );

  const ageNum = parseInt(age, 10);
  const isValid = ageNum >= 14 && ageNum <= 90 && gender !== null;

  const handleNext = () => {
    if (!isValid || !gender) return;
    dispatch({
      type: 'UPDATE_ONBOARDING',
      payload: { age: ageNum, gender },
    });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        How old are you?
      </h1>

      <input
        type="number"
        inputMode="numeric"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
        autoFocus
        className="w-full px-4 py-4 bg-[#141417] border border-[#27272A] rounded-md text-lg text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#B91C1C] transition-colors mb-6"
      />

      <p className="text-[#A1A1AA] mb-3 text-sm">Gender</p>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {(['male', 'female', 'other'] as Gender[]).map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`py-3 rounded-md border transition-colors capitalize ${
              gender === g
                ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                : 'bg-[#141417] border-[#27272A] text-[#A1A1AA] hover:border-[#3F3F46]'
            }`}
          >
            {g}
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