// ============================================================
// IRON SOUL — Plan View
// src/pages/Plan.tsx
//
// Full 6-week structure visible. Phase ribbon up top,
// week-by-week accordion. Current week defaults expanded.
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';
import {
  Plan as PlanType,
  PlannedWeek,
  PlannedDay,
} from '@/features/training-engine/planGenerator';

export default function Plan() {
  const navigate = useNavigate();
  const { state } = useAppStore();
  const plan = state.plan as unknown as PlanType | null;

  const [expandedWeek, setExpandedWeek] = useState<number>(state.currentWeek);

  if (!plan) {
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

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5]">
      {/* ─── Header ─── */}
      <header className="border-b border-[#1F1F23] sticky top-0 bg-[#0A0A0B] z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/app/dashboard')}
            className="text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
          >
            ← Dashboard
          </button>
          <div className="text-sm font-semibold">Your Plan</div>
          <div className="w-20" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* ─── Phase ribbon ─── */}
        <div className="mb-10">
          <div className="text-xs text-[#71717A] uppercase tracking-wider mb-3">
            Six-week cycle
          </div>
          <PhaseRibbon currentWeek={state.currentWeek} />
        </div>

        {/* ─── Week-by-week accordion ─── */}
        <div className="space-y-3">
          {plan.weeks.map((week) => (
            <WeekCard
              key={week.weekNumber}
              week={week}
              isCurrent={week.weekNumber === state.currentWeek}
              isExpanded={expandedWeek === week.weekNumber}
              onToggle={() =>
                setExpandedWeek(
                  expandedWeek === week.weekNumber ? -1 : week.weekNumber
                )
              }
              completedDays={state.completedDays}
              onStartDay={(dayId) => navigate(`/app/workout/${dayId}`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

// ─── Phase Ribbon ──────────────────────────────────────────────────────

interface PhaseRibbonProps {
  currentWeek: number;
}

function PhaseRibbon({ currentWeek }: PhaseRibbonProps) {
  const segments = [
    { phase: 'Accumulation', weeks: 'Weeks 1–2', flex: 2 },
    { phase: 'Overload', weeks: 'Weeks 3–4', flex: 2 },
    { phase: 'Peak', weeks: 'Week 5', flex: 1 },
    { phase: 'Deload', weeks: 'Week 6', flex: 1 },
  ];

  function isActive(seg: typeof segments[number]): boolean {
    if (seg.phase === 'Accumulation') return currentWeek <= 2;
    if (seg.phase === 'Overload') return currentWeek >= 3 && currentWeek <= 4;
    if (seg.phase === 'Peak') return currentWeek === 5;
    if (seg.phase === 'Deload') return currentWeek === 6;
    return false;
  }

  return (
    <div className="grid grid-cols-2 sm:flex gap-2">
      {segments.map((seg) => {
        const active = isActive(seg);
        return (
          <div
            key={seg.phase}
            className={`rounded-md p-3 transition-colors ${
              active
                ? 'bg-[#B91C1C] text-white'
                : 'bg-[#141417] text-[#A1A1AA] border border-[#1F1F23]'
            }`}
            style={{ flex: window.innerWidth >= 640 ? seg.flex : undefined }}
          >
            <div className="text-xs uppercase tracking-wider opacity-70">
              {seg.weeks}
            </div>
            <div className="font-semibold text-sm mt-0.5 whitespace-nowrap">{seg.phase}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Week Card (accordion) ─────────────────────────────────────────────

interface WeekCardProps {
  week: PlannedWeek;
  isCurrent: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  completedDays: Record<string, boolean>;
  onStartDay: (dayId: string) => void;
}

function WeekCard({
  week,
  isCurrent,
  isExpanded,
  onToggle,
  completedDays,
  onStartDay,
}: WeekCardProps) {
  const trainingDays = week.days.filter((d) => d.kind !== 'Rest');
  const completedCount = trainingDays.filter(
    (d) => completedDays[`week${week.weekNumber}_${d.dayId}`]
  ).length;

  return (
    <div
      className={`rounded-lg border overflow-hidden transition-colors ${
        isCurrent
          ? 'border-[#B91C1C] bg-[#141417]'
          : 'border-[#1F1F23] bg-[#141417]'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#1C1C20] transition-colors"
      >
        <div className="flex items-center gap-4 text-left">
          <div className="text-2xl font-bold tabular-nums w-12">
            {week.weekNumber}
          </div>
          <div>
            <div className="font-semibold">Week {week.weekNumber}</div>
            <div className="text-xs text-[#A1A1AA]">{week.phase}</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-[#A1A1AA] tabular-nums">
            {completedCount}/{trainingDays.length}
          </div>
          <div
            className={`text-[#71717A] transition-transform ${
              isExpanded ? 'rotate-90' : ''
            }`}
          >
            →
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-[#1F1F23] p-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {week.days.map((day) => (
              <DayCard
                key={day.dayId}
                day={day}
                isCompleted={
                  !!completedDays[`week${week.weekNumber}_${day.dayId}`]
                }
                onStart={() => day.kind !== 'Rest' && onStartDay(day.dayId)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Day Card ──────────────────────────────────────────────────────────

interface DayCardProps {
  day: PlannedDay;
  isCompleted: boolean;
  onStart: () => void;
}

function DayCard({ day, isCompleted, onStart }: DayCardProps) {
  const isRest = day.kind === 'Rest';

  return (
    <button
      onClick={onStart}
      disabled={isRest}
      className={`rounded-md border p-3 text-left transition-colors ${
        isRest
          ? 'border-[#1F1F23] bg-[#0A0A0B] text-[#71717A] cursor-default'
          : isCompleted
          ? 'border-[#15803D] bg-[#141417] hover:bg-[#1C1C20]'
          : 'border-[#27272A] bg-[#141417] hover:bg-[#1C1C20] hover:border-[#3F3F46]'
      }`}
    >
      <div className="text-xs uppercase tracking-wider opacity-70 mb-1">
        {day.label.slice(0, 3)}
      </div>
      <div className="font-medium text-sm">
        {isRest ? 'Rest' : day.kind}
      </div>
      {!isRest && (
        <div className="text-xs text-[#71717A] mt-1">
          {isCompleted ? '✓ Done' : `${day.exercises.length} ex`}
        </div>
      )}
    </button>
  );
}