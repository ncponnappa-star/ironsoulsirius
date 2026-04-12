// src/components/nutrition/Nutrition.tsx
import { MEALS, SUPPLEMENTS } from '@/data/programData';
import { useAppStore } from '@/store/appStore';
export function Nutrition() {
  const { state } = useAppStore();
  const plan = state.plan as Record<string,unknown>|null;
  const cals = (plan?.calorie_target as number) || 2600;
  const protein = (plan?.protein_target as number) || 218;
  const carbs = (plan?.carb_target as number) || 230;
  const fat = (plan?.fat_target as number) || 90;
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-syne font-extrabold text-2xl">Nutrition Plan</h2>
        <span className="bg-[#e8ff47]/15 border border-[#e8ff47]/20 text-[#e8ff47] text-xs font-bold px-3 py-1.5 rounded-full">{cals.toLocaleString()} kcal/day</span>
      </div>
      {/* Macros */}
      <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 mb-6 flex items-center gap-8">
        <svg viewBox="0 0 120 120" className="w-28 h-28 flex-shrink-0">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#1a1a2e" strokeWidth="12"/>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#4ecdc4" strokeWidth="12" strokeDasharray="314" strokeDashoffset="0" strokeLinecap="round" transform="rotate(-90 60 60)"/>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#ffd60a" strokeWidth="12" strokeDasharray="314" strokeDashoffset="200" strokeLinecap="round" transform="rotate(-90 60 60)"/>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#ff6b35" strokeWidth="12" strokeDasharray="314" strokeDashoffset="280" strokeLinecap="round" transform="rotate(-90 60 60)"/>
        </svg>
        <div>
          <p className="font-syne font-extrabold text-3xl mb-1">{cals.toLocaleString()} <span className="text-base text-white/30">kcal</span></p>
          <p className="text-xs text-white/30 mb-4">Daily target · Training days +100</p>
          <div className="space-y-2">
            {[{color:'#4ecdc4',label:'Protein',val:`${protein}g`},{color:'#ffd60a',label:'Carbs',val:`${carbs}g`},{color:'#ff6b35',label:'Fats',val:`${fat}g`}].map(m=>(
              <div key={m.label} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{background:m.color}}/>
                <span className="text-sm text-white/50 flex-1">{m.label}</span>
                <span className="font-mono font-bold text-sm" style={{color:m.color}}>{m.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Meals */}
      <h3 className="font-syne font-extrabold text-xl mb-4">Meal Schedule</h3>
      <div className="space-y-3 mb-8">
        {MEALS.map(m=>(
          <div key={m.name} className="bg-[#12121f] border border-white/[0.06] rounded-xl p-4 flex items-start gap-3 hover:border-white/15 transition-colors">
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg flex-shrink-0">{m.emoji}</div>
            <div className="flex-1">
              <p className="text-xs text-white/30 mb-0.5">{m.time}</p>
              <p className="text-sm font-semibold">{m.name}</p>
              <p className="text-xs text-white/40 mt-1 leading-relaxed">{m.desc}</p>
            </div>
            <span className="font-mono text-sm font-bold text-[#e8ff47] whitespace-nowrap">{m.cals}</span>
          </div>
        ))}
      </div>
      {/* Supplements */}
      <h3 className="font-syne font-extrabold text-xl mb-4">Supplements</h3>
      <div className="space-y-3">
        {SUPPLEMENTS.map(s=>(
          <div key={s.name} className="bg-[#12121f] border border-white/[0.06] rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg flex-shrink-0">{s.emoji}</div>
            <div><p className="text-sm font-semibold">{s.name}</p><p className="text-xs text-white/40 mt-1">{s.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
