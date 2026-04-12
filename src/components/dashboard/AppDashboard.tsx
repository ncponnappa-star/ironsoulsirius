// ============================================================
// DASHBOARD
// src/components/dashboard/Dashboard.tsx
// ============================================================
import { useAppStore } from '@/store/appStore';
import { PROGRAM_DAYS } from '@/data/programData';
type Screen = string;
interface Props { onNavigate: (s: Screen) => void; }
export function Dashboard({ onNavigate }: Props) {
  const { state } = useAppStore();
  const today = PROGRAM_DAYS[state.currentWorkoutDay] || PROGRAM_DAYS[0];
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  const name = (state.userProfile.name || 'Athlete').split(' ')[0];
  const plan = state.plan as Record<string, unknown> | null;
  const insight = (plan?.ai_insight as string) || 'Your visceral fat is your #1 target. Hit your protein goal today and complete your session — consistency this week is everything.';

  const stats = [
    { label: 'Body Weight', value: state.progress.weight || '—', unit: 'kg', target: 'Target: 95-97kg', c1: '#e8ff47', c2: '#ff6b35' },
    { label: 'Body Fat', value: state.progress.bf || '—', unit: '%', target: 'Target: 12-13%', c1: '#ff4757', c2: '#ff6b35' },
    { label: 'Muscle Mass', value: state.progress.smm || '—', unit: 'kg', target: '↑ Elite range', c1: '#4ecdc4', c2: '#a855f7', pos: true },
    { label: 'Sessions Done', value: state.sessions, unit: '', target: `${state.sessions} / 48 total`, c1: '#22c55e', c2: '#4ecdc4' },
  ];

  const tagColors: Record<string, string> = { push: 'bg-red-500/15 text-red-400', pull: 'bg-cyan-500/15 text-cyan-400', legs: 'bg-purple-500/15 text-purple-400', upper: 'bg-orange-500/15 text-orange-400', lower: 'bg-green-500/15 text-green-400', cardio: 'bg-white/10 text-white/50', rest: 'bg-white/5 text-white/30' };

  return (
    <div className="p-7">
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm text-white/30 mb-1">{greet}, {name}</p>
        <h2 className="font-syne font-extrabold text-3xl leading-tight">{state.sessions > 0 ? `${state.sessions} sessions complete 💪` : "Let's get to work 🔥"}</h2>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(s => (
          <button key={s.label} onClick={() => onNavigate('progress')} className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 text-left hover:-translate-y-0.5 transition-transform relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg,${s.c1},${s.c2})` }} />
            <p className="text-xs text-white/30 uppercase tracking-wider font-semibold mb-2">{s.label}</p>
            <p className="font-syne font-extrabold text-3xl leading-none">{s.value}<span className="text-sm text-white/30 ml-1">{s.unit}</span></p>
            <p className={`text-xs mt-1.5 font-semibold font-mono ${s.pos ? 'text-green-400' : 'text-white/30'}`}>{s.target}</p>
          </button>
        ))}
      </div>

      {/* Today's workout */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-syne font-extrabold text-xl">Today's Session</h3>
          <button onClick={() => onNavigate('plan')} className="text-sm text-[#e8ff47] font-semibold">Full plan →</button>
        </div>
        <button onClick={() => onNavigate('logger')} className="w-full bg-[#12121f] border border-[#e8ff47]/20 rounded-2xl p-5 text-left hover:border-[#e8ff47]/40 transition-colors" style={{ background: 'linear-gradient(135deg, #12121f, rgba(232,255,71,0.02))' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-mono text-[#e8ff47] uppercase tracking-widest mb-1">{today.day} · Day {state.currentWorkoutDay + 1}</p>
              <p className="font-syne font-extrabold text-2xl mb-1">{today.name} DAY</p>
              <p className="text-sm text-white/50">{today.focus} · {today.exercises.length} exercises</p>
              <span className={`inline-block mt-2 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-lg ${tagColors[today.tag]}`}>{today.tag.toUpperCase()}</span>
            </div>
            <span className="text-3xl opacity-40">→</span>
          </div>
        </button>
      </div>

      {/* Week dots */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-syne font-extrabold text-xl">This Week</h3>
          <span className="text-sm text-white/30">Week 1 of 8</span>
        </div>
        <div className="flex gap-2 mb-2">
          {PROGRAM_DAYS.map((d, i) => (
            <div key={d.id} className={`flex-1 h-2 rounded-full transition-all ${
              state.completedDays[`week1_${d.id}`] ? 'bg-green-400' :
              i === state.currentWorkoutDay ? 'bg-[#e8ff47]' : 'bg-white/10'
            }`} />
          ))}
        </div>
        <div className="flex justify-between">
          {['MON','TUE','WED','THU','FRI','SAT','SUN'].map(d => (
            <span key={d} className="text-[9px] text-white/20 font-mono">{d}</span>
          ))}
        </div>
      </div>

      {/* AI insight */}
      <div className="bg-gradient-to-br from-purple-500/8 to-cyan-500/5 border border-purple-500/20 rounded-2xl p-5 flex gap-4">
        <span className="text-2xl flex-shrink-0">🤖</span>
        <div>
          <p className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">AI Coach Insight</p>
          <p className="text-sm text-white/60 leading-relaxed">{insight}</p>
        </div>
      </div>
    </div>
  );
}
