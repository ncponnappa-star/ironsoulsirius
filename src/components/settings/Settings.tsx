// ============================================================
// SETTINGS
// src/components/settings/Settings.tsx
// ============================================================
import { useState } from 'react';
import { useAppStore } from '@/store/appStore';

interface Props { onReset: () => void; showToast: (m: string) => void; }

export function Settings({ onReset, showToast }: Props) {
  const { state, dispatch } = useAppStore();
  const [toggles, setToggles] = useState({
    workoutReminders: true,
    restTimerSound: true,
    streakAlerts: true,
    communityActivity: false,
    weeklyReport: true,
  });

  const toggle = (key: keyof typeof toggles) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  const name = state.userProfile.name || 'Athlete';
  const plan = state.plan as Record<string, unknown> | null;

  const Toggle = ({ id }: { id: keyof typeof toggles }) => (
    <div
      onClick={() => toggle(id)}
      className={`w-11 h-6 rounded-full border cursor-pointer transition-all relative flex-shrink-0 ${
        toggles[id] ? 'bg-[#e8ff47] border-[#e8ff47]' : 'bg-white/10 border-white/10'
      }`}
    >
      <div className={`absolute w-4 h-4 rounded-full bg-white top-0.5 transition-transform ${
        toggles[id] ? 'translate-x-5 left-0.5' : 'left-0.5'
      }`} />
    </div>
  );

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-8">
      <h3 className="font-syne font-extrabold text-base mb-4 pb-3 border-b border-white/[0.06]">{title}</h3>
      <div className="space-y-1">{children}</div>
    </div>
  );

  const Row = ({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) => (
    <div className="flex items-center justify-between py-3.5 border-b border-white/[0.04] last:border-0">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {sub && <p className="text-xs text-white/30 mt-0.5">{sub}</p>}
      </div>
      {children}
    </div>
  );

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="font-syne font-extrabold text-2xl mb-6">Settings</h2>

      <Section title="Profile">
        <Row label="Display Name" sub={name}>
          <button onClick={() => showToast('✏️ Profile updated!')} className="bg-white/5 border border-white/10 text-white/50 text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">Edit</button>
        </Row>
        <Row label="Current Plan" sub="8-Week Transformation · Week 1">
          <span className="bg-[#e8ff47]/15 border border-[#e8ff47]/20 text-[#e8ff47] text-xs font-bold px-3 py-1 rounded-full">Active</span>
        </Row>
        <Row label="Sessions Completed" sub={`${state.sessions} of 48 total`}>
          <span className="font-mono font-bold text-[#e8ff47]">{Math.round((state.sessions / 48) * 100)}%</span>
        </Row>
        <Row label="Current Streak">
          <span className="font-mono font-bold text-[#e8ff47]">🔥 {state.streak} days</span>
        </Row>
      </Section>

      <Section title="AI & Plan">
        <Row label="Daily Calorie Target" sub={(plan?.calorie_target as number)?.toLocaleString() + ' kcal' || '2,600 kcal'}>
          <button onClick={() => showToast('🤖 Recalculating targets...')} className="bg-white/5 border border-white/10 text-white/50 text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">Recalc</button>
        </Row>
        <Row label="Protein Target" sub={`${plan?.protein_target || 218}g daily`}>
          <span className="font-mono text-sm font-bold text-cyan-400">{String(plan?.protein_target || 218)}g</span>
        </Row>
        <Row label="Training Intensity">
          <span className="text-xs text-white/40">{(state.onboardData?.intensity as string) || 'Moderate'}</span>
        </Row>
      </Section>

      <Section title="Notifications">
        <Row label="Workout Reminders" sub="Daily at 6:30 AM">
          <Toggle id="workoutReminders" />
        </Row>
        <Row label="Rest Timer Sound" sub="Beep when rest period ends">
          <Toggle id="restTimerSound" />
        </Row>
        <Row label="Streak Alerts" sub="Don't break your streak">
          <Toggle id="streakAlerts" />
        </Row>
        <Row label="Community Activity" sub="Likes, comments, badges">
          <Toggle id="communityActivity" />
        </Row>
        <Row label="Weekly Progress Report" sub="Every Sunday morning">
          <Toggle id="weeklyReport" />
        </Row>
      </Section>

      <Section title="Body Metrics">
        <Row label="Starting Weight" sub="From InBody scan">
          <span className="font-mono text-sm font-bold text-white/40">101.4 kg</span>
        </Row>
        <Row label="Starting Body Fat" sub="From InBody scan">
          <span className="font-mono text-sm font-bold text-white/40">17.2%</span>
        </Row>
        <Row label="Starting SMM" sub="Skeletal muscle mass">
          <span className="font-mono text-sm font-bold text-white/40">48.6 kg</span>
        </Row>
        <Row label="Update InBody Data">
          <button onClick={() => showToast('📊 Open Progress tab to update measurements')} className="bg-white/5 border border-white/10 text-white/50 text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">Update</button>
        </Row>
      </Section>

      <Section title="Data & Privacy">
        <Row label="Export My Data" sub="Download all workouts & progress as CSV">
          <button onClick={() => showToast('📤 Export started — check your downloads')} className="bg-white/5 border border-white/10 text-white/50 text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">Export</button>
        </Row>
        <Row label="Privacy Settings" sub="Control what's visible to community">
          <button onClick={() => showToast('🔒 Privacy settings saved')} className="bg-white/5 border border-white/10 text-white/50 text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">Manage</button>
        </Row>
        <Row label="Delete Account" sub="Permanently remove all data">
          <button onClick={() => showToast('⚠️ Contact support to delete account')} className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold px-4 py-2 rounded-xl hover:bg-red-500/20 transition-colors">Delete</button>
        </Row>
      </Section>

      {/* Reset / Regenerate */}
      <div className="bg-gradient-to-br from-orange-500/8 to-red-500/5 border border-orange-500/15 rounded-2xl p-5 mb-6">
        <p className="font-syne font-bold text-base mb-1">Regenerate Your Plan</p>
        <p className="text-sm text-white/40 mb-4 leading-relaxed">Re-run the AI onboarding to generate a completely new program based on your current measurements and goals.</p>
        <button
          onClick={() => {
            if (window.confirm('This will reset all your progress and generate a new plan. Are you sure?')) {
              dispatch({ type: 'RESET' });
              onReset();
            }
          }}
          className="bg-orange-500/15 border border-orange-500/25 text-orange-400 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-orange-500/25 transition-colors"
        >
          🔄 Regenerate Plan
        </button>
      </div>

      {/* Version */}
      <div className="text-center text-xs text-white/20 font-mono pb-4">
        Iron Soul Sirius v1.0.0 · Built with 🔥
      </div>
    </div>
  );
}
