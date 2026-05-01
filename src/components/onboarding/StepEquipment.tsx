// ============================================================
// IRON SOUL — Onboarding · Step 7: Equipment
// src/components/onboarding/StepEquipment.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore, Equipment } from '@/store/appStore';

interface StepEquipmentProps {
  onNext: () => void;
}

const OPTIONS: { value: Equipment; title: string; description: string }[] = [
  {
    value: 'FullGym',
    title: 'Full gym',
    description: 'Barbell, rack, machines, dumbbells, cables.',
  },
  {
    value: 'HomeGym',
    title: 'Home gym',
    description: 'Rack, barbell, dumbbells. No machines.',
  },
  {
    value: 'Dumbbells',
    title: 'Dumbbells only',
    description: 'A pair of adjustable or fixed dumbbells. Bench optional.',
  },
];

export default function StepEquipment({ onNext }: StepEquipmentProps) {
  const { state, dispatch } = useAppStore();
  const [equipment, setEquipment] = useState<Equipment | null>(
    state.onboardData.equipment ?? null
  );

  const handleNext = () => {
    if (!equipment) return;
    dispatch({ type: 'UPDATE_ONBOARDING', payload: { equipment } });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">
        What equipment do you have?
      </h1>

      <div className="space-y-3 mb-6">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setEquipment(opt.value)}
            className={`w-full text-left p-5 rounded-md border transition-colors ${
              equipment === opt.value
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
        disabled={!equipment}
        className="w-full py-4 bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-[#27272A] disabled:text-[#71717A] disabled:cursor-not-allowed text-white font-medium rounded-md transition-colors"
      >
        Continue
      </button>
    </div>
  );
}