// ============================================================
// GENERATING PLAN
// src/components/onboarding/GeneratingPlan.tsx
// ============================================================
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/appStore';
interface Props { onComplete: () => void; showToast: (m: string) => void; }
export function GeneratingPlan({ onComplete, showToast }: Props) {
  const { state, dispatch } = useAppStore();
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { icon: '🧠', text: 'Analysing body composition data' },
    { icon: '💪', text: 'Designing workout split & exercises' },
    { icon: '🍛', text: 'Calculating nutrition targets' },
    { icon: '⚠️', text: 'Applying injury modifications' },
    { icon: '✨', text: 'Finalising your personalised plan' },
  ];

  useEffect(() => {
    const interval = setInterval(() => setActiveStep(p => Math.min(p + 1, steps.length)), 1400);
    generatePlan();
    return () => clearInterval(interval);
  }, []);

  async function generatePlan() {
    const p = state.userProfile;
    const o = state.onboardData;
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Generate a personalised ${o['timeline'] || '8-week'} fitness plan for:
Age: ${p.age}, Weight: ${p.weight}kg, Height: ${p.height}cm, BF: ${p.bf}%
Goal: ${o['goal'] || 'fat loss and muscle gain'}
Level: ${o['level'] || 'advanced'}
Days: ${o['days'] || 6}/week, Equipment: ${o['equipment'] || 'full gym'}
Injuries: ${Array.isArray(o['injuries']) ? o['injuries'].join(', ') : 'none'}
Diet: ${o['diet'] || 'omnivore'}, Cuisine: ${o['cuisine'] || 'Indian'}
Intensity: ${o['intensity'] || 'Moderate'}

Respond ONLY with JSON (no markdown): {"calorie_target":number,"protein_target":number,"carb_target":number,"fat_target":number,"ai_insight":"one specific coaching insight","summary":"2-sentence personalised summary"}`
          }]
        })
      });
      const data = await res.json();
      const text = data.content[0].text;
      const match = text.match(/\{[\s\S]*\}/);
      if (match) dispatch({ type: 'SET_PLAN', payload: JSON.parse(match[0]) });
    } catch {
      dispatch({ type: 'SET_PLAN', payload: { calorie_target: 2600, protein_target: 218, carb_target: 230, fat_target: 90, ai_insight: 'Stay consistent. Hit your protein target every day.', summary: 'Your personalised plan is ready.' } });
    }
    setTimeout(onComplete, 500);
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-16 text-center">
      <div className="w-20 h-20 mx-auto mb-8 relative">
        {[0,1,2].map(i => (
          <div key={i} className={`absolute inset-${i*2.5} rounded-full border-[3px] border-transparent border-t-[#e8ff47]`}
            style={{ animation: `spin ${1 + i * 0.5}s linear infinite`, borderTopColor: ['#e8ff47','#ff6b35','#4ecdc4'][i] }} />
        ))}
      </div>
      <h2 className="font-syne font-extrabold text-2xl mb-3">Building your plan...</h2>
      <p className="text-sm text-white/50 mb-8 leading-relaxed">Our AI is analysing your data and creating a hyper-personalised transformation program.</p>
      <div className="flex flex-col gap-3 text-left">
        {steps.map((s, i) => (
          <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm transition-all ${
            i < activeStep ? 'border-green-500/20 text-green-400' :
            i === activeStep ? 'border-[#e8ff47]/20 bg-[#e8ff47]/5 text-[#e8ff47]' :
            'border-white/[0.06] text-white/30'
          }`}>
            <span className="text-lg w-6">{i < activeStep ? '✓' : s.icon}</span>
            {s.text}
          </div>
        ))}
      </div>
    </div>
  );
}
