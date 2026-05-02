// ============================================================
// IRON SOUL — Onboarding (entry point)
// src/pages/Onboarding.tsx
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';

import StepName from '@/components/onboarding/StepName';
import StepAgeGender from '@/components/onboarding/StepAgeGender';
import StepBody from '@/components/onboarding/StepBody';
import StepLevel from '@/components/onboarding/StepLevel';
import StepGoal from '@/components/onboarding/StepGoal';
import StepSchedule from '@/components/onboarding/StepSchedule';
import StepEquipment from '@/components/onboarding/StepEquipment';
import StepWeakAreas from '@/components/onboarding/StepWeakAreas';

const TOTAL_STEPS = 8;

export default function Onboarding() {
  const navigate = useNavigate();
  const { dispatch } = useAppStore();
  const [step, setStep] = useState(1);

  const next = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      dispatch({ type: 'COMPLETE_ONBOARDING' });
      navigate('/generating-plan');
    }
  };

  const back = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] flex flex-col">
      <header className="border-b border-[#1F1F23]">
        <div className="max-w-2xl mx-auto px-6 py-5 flex items-center justify-between">
          <span className="text-sm text-[#A1A1AA] font-medium">
            Step {step} of {TOTAL_STEPS}
          </span>
          <button
            onClick={back}
            className="text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
          >
            Back
          </button>
        </div>
        <div className="h-0.5 bg-[#1F1F23]">
          <div
            className="h-full bg-[#B91C1C] transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {step === 1 && <StepName onNext={next} />}
          {step === 2 && <StepAgeGender onNext={next} />}
          {step === 3 && <StepBody onNext={next} />}
          {step === 4 && <StepLevel onNext={next} />}
          {step === 5 && <StepGoal onNext={next} />}
          {step === 6 && <StepSchedule onNext={next} />}
          {step === 7 && <StepEquipment onNext={next} />}
          {step === 8 && <StepWeakAreas onNext={next} />}
        </div>
      </main>
    </div>
  );
}