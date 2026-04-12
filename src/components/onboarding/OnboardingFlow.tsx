// ============================================================
// ONBOARDING FLOW
// src/components/onboarding/OnboardingFlow.tsx
// ============================================================
import { useState } from 'react';
import { useAppStore } from '@/store/appStore';

interface Props { onGenerating: () => void; }

export function OnboardingFlow({ onGenerating }: Props) {
  const { dispatch } = useAppStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', age: '', height: '', weight: '', gender: 'male', bf: '' });
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [multiChoices, setMultiChoices] = useState<Record<string, string[]>>({});
  const [extras, setExtras] = useState({ sleep: '', stress: '', timeline: '8 weeks', intensity: '' });

  const choose = (key: string, val: string) => setChoices(c => ({ ...c, [key]: val }));
  const toggleMulti = (key: string, val: string) => {
    setMultiChoices(c => {
      const existing = c[key] || [];
      return { ...c, [key]: existing.includes(val) ? existing.filter(v => v !== val) : [...existing, val] };
    });
  };
  const isChosen = (key: string, val: string) => choices[key] === val;
  const isMulti = (key: string, val: string) => (multiChoices[key] || []).includes(val);

  const btnBase = "flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all text-sm font-medium";
  const btnActive = "bg-[#e8ff47]/10 border-[#e8ff47]/40 text-[#e8ff47]";
  const btnInactive = "bg-white/5 border-white/10 text-white/50 hover:border-white/20 hover:text-white/80";

  const handleGenerate = () => {
    dispatch({
      type: 'COMPLETE_ONBOARDING',
      payload: {
        profile: {
          name: form.name || 'Athlete', age: parseInt(form.age) || 30,
          weight: parseFloat(form.weight) || 80, height: parseInt(form.height) || 175,
          gender: form.gender, bf: parseFloat(form.bf) || 20,
          smm: 0, vf: 0,
        },
        onboardData: { ...choices, ...extras, injuries: multiChoices['injuries'] || [] },
      },
    });
    onGenerating();
  };

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      {/* Progress dots */}
      <div className="flex gap-2 justify-center mb-8">
        {[1,2,3,4,5].map(n => (
          <div key={n} className={`h-1 rounded-full transition-all ${
            n < step ? 'bg-[#e8ff47] w-8' : n === step ? 'bg-[#e8ff47] w-12 shadow-[0_0_8px_rgba(232,255,71,0.5)]' : 'bg-white/10 w-8'
          }`} />
        ))}
      </div>

      {/* Step 1 — About You */}
      {step === 1 && (
        <div>
          <p className="text-xs font-mono text-[#e8ff47] tracking-widest uppercase mb-3">Step 1 of 5 — About You</p>
          <h2 className="font-syne font-extrabold text-3xl leading-tight mb-8">Let's build your <span className="text-[#e8ff47]">perfect plan</span></h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { id: 'name', label: 'Full Name', placeholder: 'Your name', type: 'text', col: 2 },
              { id: 'age', label: 'Age', placeholder: 'e.g. 43', type: 'number' },
              { id: 'height', label: 'Height (cm)', placeholder: 'e.g. 181', type: 'number' },
              { id: 'weight', label: 'Weight (kg)', placeholder: 'e.g. 101.4', type: 'number' },
              { id: 'bf', label: 'Body Fat % (optional)', placeholder: 'e.g. 17.2', type: 'number' },
            ].map(f => (
              <div key={f.id} className={f.col === 2 ? 'col-span-2' : ''}>
                <label className="text-xs font-semibold text-white/40 uppercase tracking-wider block mb-2">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#e8ff47]/40 transition-colors"
                  onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div className="flex justify-end"><button onClick={() => setStep(2)} className="bg-[#e8ff47] text-black font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">Continue →</button></div>
        </div>
      )}

      {/* Step 2 — Goals */}
      {step === 2 && (
        <div>
          <p className="text-xs font-mono text-[#e8ff47] tracking-widest uppercase mb-3">Step 2 of 5 — Goals</p>
          <h2 className="font-syne font-extrabold text-3xl leading-tight mb-8">What's your <span className="text-[#e8ff47]">mission?</span></h2>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Primary Goal</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { val: 'fat-muscle', icon: '⚡', text: 'Lose Fat & Build Muscle', sub: 'Body recomposition' },
              { val: 'fat-loss', icon: '🔥', text: 'Lose Fat', sub: 'Cut phase' },
              { val: 'muscle', icon: '💪', text: 'Build Muscle', sub: 'Bulk phase' },
              { val: 'performance', icon: '🏆', text: 'Athletic Performance', sub: 'Strength & power' },
            ].map(o => (
              <button key={o.val} onClick={() => choose('goal', o.val)} className={`${btnBase} ${isChosen('goal', o.val) ? btnActive : btnInactive}`}>
                <span className="text-xl">{o.icon}</span>
                <div className="text-left"><div className="font-semibold text-xs">{o.text}</div><div className="text-xs opacity-60 mt-0.5">{o.sub}</div></div>
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Fitness Level</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { val: 'beginner', icon: '🌱', text: 'Beginner', sub: '0-1 years' },
              { val: 'intermediate', icon: '📈', text: 'Intermediate', sub: '1-3 years' },
              { val: 'advanced', icon: '🔱', text: 'Advanced', sub: '3-5 years' },
              { val: 'elite', icon: '⚔️', text: 'Elite', sub: '5+ years' },
            ].map(o => (
              <button key={o.val} onClick={() => choose('level', o.val)} className={`${btnBase} ${isChosen('level', o.val) ? btnActive : btnInactive}`}>
                <span className="text-xl">{o.icon}</span>
                <div className="text-left"><div className="font-semibold text-xs">{o.text}</div><div className="text-xs opacity-60 mt-0.5">{o.sub}</div></div>
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="bg-white/5 text-white/50 border border-white/10 font-bold px-6 py-3 rounded-xl">← Back</button>
            <button onClick={() => setStep(3)} className="bg-[#e8ff47] text-black font-bold px-8 py-3 rounded-xl">Continue →</button>
          </div>
        </div>
      )}

      {/* Step 3 — Training */}
      {step === 3 && (
        <div>
          <p className="text-xs font-mono text-[#e8ff47] tracking-widest uppercase mb-3">Step 3 of 5 — Training</p>
          <h2 className="font-syne font-extrabold text-3xl leading-tight mb-8">Your training <span className="text-[#e8ff47]">setup</span></h2>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Days Per Week</p>
          <div className="flex gap-2 mb-6">
            {['3','4','5','6','7'].map(d => (
              <button key={d} onClick={() => choose('days', d)} className={`flex-1 py-3 rounded-xl font-bold font-mono text-sm border transition-all ${isChosen('days', d) ? btnActive : btnInactive}`}>{d}</button>
            ))}
          </div>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Equipment</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { val: 'full-gym', icon: '🏋️', text: 'Full Gym', sub: 'All equipment' },
              { val: 'home-equipment', icon: '🏠', text: 'Home + Equipment', sub: 'Dumbbells, bands' },
              { val: 'bodyweight', icon: '🤸', text: 'Bodyweight Only', sub: 'No equipment' },
              { val: 'mixed', icon: '🔀', text: 'Gym + Home Mix', sub: 'Flexible' },
            ].map(o => (
              <button key={o.val} onClick={() => choose('equipment', o.val)} className={`${btnBase} ${isChosen('equipment', o.val) ? btnActive : btnInactive}`}>
                <span className="text-xl">{o.icon}</span>
                <div className="text-left"><div className="font-semibold text-xs">{o.text}</div><div className="text-xs opacity-60 mt-0.5">{o.sub}</div></div>
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Injuries (select all)</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { val: 'none', icon: '✅', text: 'No injuries' },
              { val: 'knee', icon: '🦵', text: 'Knee problems' },
              { val: 'shoulder', icon: '💪', text: 'Shoulder issues' },
              { val: 'back', icon: '🔙', text: 'Lower back' },
              { val: 'hip', icon: '🦴', text: 'Hip problems' },
              { val: 'wrist', icon: '✋', text: 'Wrist / elbow' },
            ].map(o => (
              <button key={o.val} onClick={() => toggleMulti('injuries', o.val)} className={`${btnBase} ${isMulti('injuries', o.val) ? btnActive : btnInactive}`}>
                <span className="text-xl">{o.icon}</span>
                <div className="font-semibold text-xs">{o.text}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="bg-white/5 text-white/50 border border-white/10 font-bold px-6 py-3 rounded-xl">← Back</button>
            <button onClick={() => setStep(4)} className="bg-[#e8ff47] text-black font-bold px-8 py-3 rounded-xl">Continue →</button>
          </div>
        </div>
      )}

      {/* Step 4 — Nutrition */}
      {step === 4 && (
        <div>
          <p className="text-xs font-mono text-[#e8ff47] tracking-widest uppercase mb-3">Step 4 of 5 — Nutrition</p>
          <h2 className="font-syne font-extrabold text-3xl leading-tight mb-8">Fuel your <span className="text-[#e8ff47]">transformation</span></h2>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Diet Preference</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { val: 'omnivore', icon: '🍖', text: 'Everything', sub: 'Non-veg included' },
              { val: 'vegetarian', icon: '🥗', text: 'Vegetarian', sub: 'No meat/fish' },
              { val: 'vegan', icon: '🌱', text: 'Vegan', sub: 'Plant-based only' },
              { val: 'eggetarian', icon: '🥚', text: 'Eggetarian', sub: 'Veg + eggs' },
            ].map(o => (
              <button key={o.val} onClick={() => choose('diet', o.val)} className={`${btnBase} ${isChosen('diet', o.val) ? btnActive : btnInactive}`}>
                <span className="text-xl">{o.icon}</span>
                <div className="text-left"><div className="font-semibold text-xs">{o.text}</div><div className="text-xs opacity-60 mt-0.5">{o.sub}</div></div>
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Cuisine</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button onClick={() => choose('cuisine', 'indian')} className={`${btnBase} ${isChosen('cuisine', 'indian') ? btnActive : btnInactive}`}><span className="text-xl">🍛</span><div className="text-left"><div className="font-semibold text-xs">Indian</div><div className="text-xs opacity-60">Dal, roti, rice-based</div></div></button>
            <button onClick={() => choose('cuisine', 'mixed')} className={`${btnBase} ${isChosen('cuisine', 'mixed') ? btnActive : btnInactive}`}><span className="text-xl">🌍</span><div className="font-semibold text-xs">Mixed / International</div></button>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { id: 'timeline', label: 'Timeline', options: ['4 weeks','8 weeks','12 weeks','6 months'] },
              { id: 'intensity', label: 'Intensity', options: ['Conservative','Moderate','Aggressive'] },
            ].map(f => (
              <div key={f.id}>
                <label className="text-xs font-semibold text-white/40 uppercase tracking-wider block mb-2">{f.label}</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                  onChange={e => setExtras(p => ({ ...p, [f.id]: e.target.value }))}>
                  {f.options.map(o => <option key={o} value={o} className="bg-[#12121f]">{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="flex justify-between">
            <button onClick={() => setStep(3)} className="bg-white/5 text-white/50 border border-white/10 font-bold px-6 py-3 rounded-xl">← Back</button>
            <button onClick={() => setStep(5)} className="bg-[#e8ff47] text-black font-bold px-8 py-3 rounded-xl">Continue →</button>
          </div>
        </div>
      )}

      {/* Step 5 — InBody Upload */}
      {step === 5 && (
        <div>
          <p className="text-xs font-mono text-[#e8ff47] tracking-widest uppercase mb-3">Step 5 of 5 — Body Scan</p>
          <h2 className="font-syne font-extrabold text-3xl leading-tight mb-4">Upload your <span className="text-[#e8ff47]">InBody scan</span></h2>
          <p className="text-sm text-white/50 mb-8 leading-relaxed">Upload your InBody or DEXA scan for maximum precision. Our AI will read your exact muscle mass, body fat, and visceral fat numbers.</p>
          <label className="flex flex-col items-center gap-3 p-10 border-2 border-dashed border-white/15 rounded-2xl cursor-pointer hover:border-[#e8ff47]/30 hover:bg-[#e8ff47]/5 transition-all mb-4">
            <span className="text-4xl">📊</span>
            <div className="text-sm font-semibold">Tap to upload InBody scan</div>
            <div className="text-xs text-white/30">JPG, PNG, PDF supported</div>
            <input type="file" className="hidden" accept="image/*,.pdf" />
          </label>
          <p className="text-center text-sm text-white/30 mb-8">
            Don't have one?{' '}
            <button onClick={handleGenerate} className="text-[#e8ff47] hover:underline">Skip and continue →</button>
          </p>
          <div className="flex justify-between">
            <button onClick={() => setStep(4)} className="bg-white/5 text-white/50 border border-white/10 font-bold px-6 py-3 rounded-xl">← Back</button>
            <button onClick={handleGenerate} className="bg-[#e8ff47] text-black font-bold px-8 py-4 rounded-xl text-base">🤖 Generate My Plan</button>
          </div>
        </div>
      )}
    </div>
  );
}
