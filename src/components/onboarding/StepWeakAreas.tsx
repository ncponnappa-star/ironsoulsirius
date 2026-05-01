// ============================================================
// IRON SOUL — Onboarding · Step 8: Weak Areas (final step)
// src/components/onboarding/StepWeakAreas.tsx
// ============================================================

import { useState } from 'react';
import { useAppStore } from '@/store/appStore';

interface StepWeakAreasProps {
  onNext: () => void;
}

const AREAS = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];
const MAX = 2;

export default function StepWeakAreas({ onNext }: StepWeakAreasProps) {
  const { state, dispatch } = useAppStore();
  const [selected, setSelected] = useState<string[]>(
    state.onboardData.weakAreas ?? []
  );

  const toggle = (area: string) => {
    if (selected.includes(area)) {
      setSelected(selected.filter((a) => a !== area));
    } else if (selected.length < MAX) {
      setSelected([...selected, area]);
    } else {
      // Remove the oldest, add the new
      setSelected([...selected.slice(1), area]);
    }
  };

  const handleNext = () => {
    dispatch({
      type: 'UPDATE_ONBOARDING',
      payload: { weakAreas: selected },
    });
    onNext();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-3 text-center">
        Pick your priorities.
      </h1>
      <p className="text-center text-[#A1A1AA] mb-8 text-sm">
        Up to {MAX} areas you want to bring up. Optional.
      </p>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {AREAS.map((area) => (
          <button
            key={area}
            onClick={() => toggle(area)}
            className={`py-4 rounded-md border transition-colors font-medium ${
              selected.includes(area)
                ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                : 'bg-[#141417] border-[#27272A] text-[#A1A1AA] hover:border-[#3F3F46]'
            }`}
          >
            {area}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        className="w-full py-4 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-medium rounded-md transition-colors"
      >
        Generate my plan
      </button>
    </div>
  );
}