// ============================================================
// IRON SOUL — Generating Plan (transition)
// src/pages/GeneratingPlanPage.tsx
// ============================================================

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore, OnboardingAnswers } from '@/store/appStore';
import { generatePlan } from '@/features/training-engine/planGenerator';

const STEPS = [
  'Reading your inputs.',
  'Selecting your training split.',
  'Calibrating volume to your level.',
  'Setting weekly progression.',
  'Plan ready.',
];

export default function GeneratingPlanPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useAppStore();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    // Generate the plan as soon as we land here
    const answers = state.onboardData as OnboardingAnswers;

    // Defensive: if onboarding incomplete, send back
    if (!answers.daysPerWeek || !answers.level || !answers.equipment) {
      navigate('/onboarding');
      return;
    }

    const plan = generatePlan(answers);
    dispatch({ type: 'SET_PLAN', payload: plan as unknown as Record<string, unknown> });

    // Walk through the messages over ~4 seconds
    const interval = setInterval(() => {
      setStepIndex((i) => {
        if (i >= STEPS.length - 1) {
          clearInterval(interval);
          return i;
        }
        return i + 1;
      });
    }, 800);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Once we've shown all messages, route to dashboard
  useEffect(() => {
    if (stepIndex === STEPS.length - 1) {
      const timeout = setTimeout(() => {
        navigate('/app/dashboard');
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [stepIndex, navigate]);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Progress bar */}
        <div className="h-0.5 bg-[#1F1F23] mb-12 overflow-hidden">
          <div
            className="h-full bg-[#B91C1C] transition-all duration-700 ease-out"
            style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
          />
        </div>

        {/* Step messages */}
        <div className="space-y-4">
          {STEPS.map((msg, i) => (
            <div
              key={i}
              className={`text-base transition-opacity duration-500 ${
                i > stepIndex
                  ? 'opacity-0'
                  : i === stepIndex
                  ? 'opacity-100 text-[#F4F4F5] font-medium'
                  : 'opacity-60 text-[#A1A1AA]'
              }`}
            >
              {msg}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}