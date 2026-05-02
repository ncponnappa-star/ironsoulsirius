// ============================================================
// IRON SOUL — Dashboard
// src/pages/Dashboard.tsx
// ============================================================

import { useNavigate } from 'react-router-dom';
import { useAppStore, OnboardingAnswers } from '@/store/appStore';
import {
  Plan,
  PlannedDay,
  getNextTrainingDay,
} from '@/features/training-engine/planGenerator';

export default function Dashboard() {
  const navigate = useNavigate();
  const { state } = useAppStore();

  const answers = state.onboardData as OnboardingAnswers;
  const plan = state.plan as unknown as Plan | null;

  // No plan? Send back to onboarding.
  if (!plan || !answers.name) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5] flex flex-col items-center justify-center px-6">
        <p className="text-[#A1A1AA] mb-6">No plan yet.</p>
        <button
          onClick={() => navigate('/onboarding')}
          className="px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white rounded-md transition-colors"
        >
          Start onboarding
        </button>
      </div>
    );
  }

  const currentWeek = plan.weeks.find((w) => w.weekNumber === state.currentWeek);
  const phase = currentWeek?.phase ?? 'Accumulation';
  const nextDay = getNextTrainingDay(plan, state.currentWeek);

  // Adherence: completed days / total non-rest days for this week
  const totalTrainingDays =
    currentWeek?.days.filter((d) => d.kind !== 'Rest').length ?? 0;
  const completedThisWeek = currentWeek
    ? currentWeek.days.filter(
        (d) =>
          d.kind !== 'Rest' &&
          state.completedDays[`week${state.currentWeek}_${d.dayId}`]
      ).length
    : 0;
  const adherencePct =
    totalTrainingDays > 0
      ? Math.round((completedThisWeek / totalTrainingDays) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5]">
      {/* ─── Header ─── */}
      <header className="border-b border-[#1F1F23]">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-[#71717A] uppercase tracking-wider mb-1">
              Iron Soul
            </div>
            <div className="text-sm text-[#A1A1AA]">
              {answers.name}
            </div>
          </div>
          <button
            onClick={() => navigate('/app/plan')}
            className="text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
          >
            View plan →
          </button>
        </div>
      </header>

      {/* ─── Main ─── */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Phase indicator */}
        <div className="mb-10">
          <div className="text-sm text-[#A1A1AA] mb-2">
            Week {state.currentWeek} of 6 · {phase}
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            {greetingForPhase(phase)}
          </h1>
        </div>

        {/* Widget grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Today's Workout — spans 2 cols on desktop */}
          <TodayCard
            day={nextDay}
            onStart={() =>
              nextDay && navigate(`/app/workout/${nextDay.dayId}`)
            }
          />

          {/* Cycle Progress */}
          <StatCard
            label="Cycle Progress"
            primary={`Week ${state.currentWeek}`}
            secondary={phase}
            progressPct={(state.currentWeek / 6) * 100}
          />

          {/* Adherence */}
          <StatCard
            label="Adherence"
            primary={`${adherencePct}%`}
            secondary={`${completedThisWeek} of ${totalTrainingDays} sessions`}
          />

          {/* Streak */}
          <StatCard
            label="Streak"
            primary={state.streak > 0 ? `${state.streak}` : '—'}
            secondary={state.streak > 0 ? 'sessions in a row' : 'log a session to start'}
          />

          {/* Total Sessions */}
          <StatCard
            label="Total Sessions"
            primary={`${state.sessions}`}
            secondary={state.sessions === 0 ? 'fresh slate' : 'logged'}
          />
        </div>
      </main>
    </div>
  );
}

// ─── Subcomponents ──────────────────────────────────────────────────────

function greetingForPhase(phase: string): string {
  switch (phase) {
    case 'Accumulation':
      return 'Build the base.';
    case 'Overload':
      return 'Push the load.';
    case 'Peak':
      return 'Test the limits.';
    case 'Deload':
      return 'Recover and reset.';
    default:
      return 'Train with structure.';
  }
}

interface TodayCardProps {
  day: PlannedDay | null;
  onStart: () => void;
}

function TodayCard({ day, onStart }: TodayCardProps) {
  if (!day) {
    return (
      <div className="md:col-span-2 bg-[#141417] border border-[#1F1F23] rounded-lg p-6 flex items-center justify-center">
        <p className="text-[#A1A1AA]">Cycle complete.</p>
      </div>
    );
  }

  if (day.kind === 'Rest') {
    return (
      <div className="md:col-span-2 bg-[#141417] border border-[#1F1F23] rounded-lg p-6">
        <div className="text-xs text-[#71717A] uppercase tracking-wider mb-2">
          Today
        </div>
        <div className="text-2xl font-bold mb-2">Rest day</div>
        <div className="text-sm text-[#A1A1AA]">
          Recovery is part of the program.
        </div>
      </div>
    );
  }

  return (
    <div className="md:col-span-2 bg-[#141417] border border-[#1F1F23] rounded-lg p-6 flex flex-col">
      <div className="text-xs text-[#71717A] uppercase tracking-wider mb-2">
        Next session
      </div>
      <div className="text-2xl font-bold mb-1">{day.kind} day</div>
      <div className="text-sm text-[#A1A1AA] mb-6">
        {day.exercises.length} exercises · ~
        {Math.round(
          day.exercises.reduce((sum, e) => sum + e.sets * 60 + e.restSec * (e.sets - 1), 0) / 60
        )}{' '}
        min
      </div>

      <button
        onClick={onStart}
        className="w-full md:w-auto md:self-start px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-medium rounded-md transition-colors"
      >
        Start session
      </button>
    </div>
  );
}

interface StatCardProps {
  label: string;
  primary: string;
  secondary?: string;
  progressPct?: number;
}

function StatCard({ label, primary, secondary, progressPct }: StatCardProps) {
  return (
    <div className="bg-[#141417] border border-[#1F1F23] rounded-lg p-6">
      <div className="text-xs text-[#71717A] uppercase tracking-wider mb-2">
        {label}
      </div>
      <div className="text-3xl font-semibold mb-1">{primary}</div>
      {secondary && (
        <div className="text-sm text-[#A1A1AA]">{secondary}</div>
      )}
      {progressPct !== undefined && (
        <div className="mt-4 h-1 bg-[#1F1F23] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#B91C1C] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </div>
  );
}