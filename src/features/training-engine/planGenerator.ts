// ============================================================
// IRON SOUL — Plan Generator
// src/features/training-engine/planGenerator.ts
//
// Deterministic. Given user onboarding answers, produces a 6-week
// plan with phase-appropriate volume and intensity. No AI calls.
// Same input → same output. Always.
// ============================================================

import { OnboardingAnswers } from '@/store/appStore';
import {
  EXERCISES,
  Exercise,
  hasEquipment,
  meetsLevel,
  MuscleGroup,
} from '@/data/exercises';
import {
  ExerciseSlot,
  getSplit,
  Split,
  SplitDay,
  setMultiplier,
} from '@/data/splits';

// ─── Plan shape ─────────────────────────────────────────────────────────

export type Phase = 'Accumulation' | 'Overload' | 'Peak' | 'Deload';

export interface PlannedExercise {
  exerciseId: string;
  name: string;
  sets: number;
  repMin: number;
  repMax: number;
  targetRpe: number;
  restSec: number;
  cue: string;
  substitutes: string[];
}

export interface PlannedDay {
  dayId: string;
  label: string;
  kind: SplitDay['kind'];
  exercises: PlannedExercise[]; // empty for rest days
}

export interface PlannedWeek {
  weekNumber: number;
  phase: Phase;
  days: PlannedDay[];
}

export interface Plan {
  splitId: string;
  generatedAt: string; // ISO timestamp
  weeks: PlannedWeek[]; // always 6
}

// ─── Phase definitions ──────────────────────────────────────────────────

interface PhaseConfig {
  phase: Phase;
  repShift: number; // shifts the slot's default rep range; negative = heavier
  rpe: number;
  setMultiplier: number; // 1.0 = base, 0.6 = deload
}

function phaseForWeek(weekNumber: number): PhaseConfig {
  if (weekNumber <= 2) {
    return { phase: 'Accumulation', repShift: 2, rpe: 7, setMultiplier: 1.0 };
  }
  if (weekNumber <= 4) {
    return { phase: 'Overload', repShift: 0, rpe: 8, setMultiplier: 1.0 };
  }
  if (weekNumber === 5) {
    return { phase: 'Peak', repShift: -2, rpe: 9, setMultiplier: 0.9 };
  }
  return { phase: 'Deload', repShift: 0, rpe: 6, setMultiplier: 0.6 };
}

// ─── Slot resolution ────────────────────────────────────────────────────

function pickExerciseForSlot(
  slot: ExerciseSlot,
  answers: OnboardingAnswers,
  alreadyUsed: Set<string>
): Exercise | null {
  // Filter pool: meets level + equipment
  let pool = EXERCISES.filter(
    (e) =>
      meetsLevel(answers.level, e.minLevel) &&
      hasEquipment(answers.equipment, e.equipment)
  );

  // Match slot type
  if (slot.pattern) {
    pool = pool.filter((e) => e.pattern === slot.pattern);
  } else if (slot.primaryMuscle) {
    pool = pool.filter((e) => e.primaryMuscle === slot.primaryMuscle);
  }

  // Compound preference for primary slots
  if (slot.preferCompound) {
    const compounds = pool.filter((e) => e.isCompound);
    if (compounds.length > 0) pool = compounds;
  }

  if (pool.length === 0) return null;

  // Prefer not-yet-used to add variety within a session
  const fresh = pool.filter((e) => !alreadyUsed.has(e.id));
  const finalPool = fresh.length > 0 ? fresh : pool;

  // Weak-area boost: if any of this slot's targets are in weakAreas,
  // prefer compound exercises hitting those muscles
  const weakSet = new Set(answers.weakAreas);
  const matchesWeak = (e: Exercise) =>
    weakSet.has(e.primaryMuscle) ||
    e.secondaryMuscles.some((m) => weakSet.has(m));
  const weakPool = finalPool.filter(matchesWeak);

  const candidates = weakPool.length > 0 ? weakPool : finalPool;

  // Deterministic pick: take the first one (alphabetical by id is the fallback)
  return candidates[0];
}

// ─── Build a day ────────────────────────────────────────────────────────

function buildDay(
  splitDay: SplitDay,
  answers: OnboardingAnswers,
  phaseConfig: PhaseConfig
): PlannedDay {
  if (splitDay.kind === 'Rest') {
    return {
      dayId: splitDay.dayId,
      label: splitDay.label,
      kind: 'Rest',
      exercises: [],
    };
  }

  const used = new Set<string>();
  const exercises: PlannedExercise[] = [];
  const levelMult = setMultiplier(answers.level);

  for (const slot of splitDay.slots) {
    const ex = pickExerciseForSlot(slot, answers, used);
    if (!ex) continue;
    used.add(ex.id);

    const sets = Math.max(
      2,
      Math.round(slot.baseSets * levelMult * phaseConfig.setMultiplier)
    );
    const repMin = Math.max(3, ex.defaultRepRange[0] + phaseConfig.repShift);
    const repMax = Math.max(repMin + 2, ex.defaultRepRange[1] + phaseConfig.repShift);

    exercises.push({
      exerciseId: ex.id,
      name: ex.name,
      sets,
      repMin,
      repMax,
      targetRpe: phaseConfig.rpe,
      restSec: ex.defaultRestSec,
      cue: ex.cue,
      substitutes: ex.substitutes,
    });
  }

  return {
    dayId: splitDay.dayId,
    label: splitDay.label,
    kind: splitDay.kind,
    exercises,
  };
}

// ─── Main entry ─────────────────────────────────────────────────────────

export function generatePlan(answers: OnboardingAnswers): Plan {
  const split: Split = getSplit(answers.daysPerWeek);

  const weeks: PlannedWeek[] = [];
  for (let weekNumber = 1; weekNumber <= 6; weekNumber++) {
    const phaseConfig = phaseForWeek(weekNumber);
    const days = split.days.map((d) => buildDay(d, answers, phaseConfig));
    weeks.push({
      weekNumber,
      phase: phaseConfig.phase,
      days,
    });
  }

  return {
    splitId: split.id,
    generatedAt: new Date().toISOString(),
    weeks,
  };
}

// ─── Helper for Dashboard / Plan view ───────────────────────────────────

export function getTodaysDay(plan: Plan, currentWeek: number): PlannedDay | null {
  const week = plan.weeks.find((w) => w.weekNumber === currentWeek);
  if (!week) return null;

  const todayJsDay = new Date().getDay(); // 0=Sun, 1=Mon, ...
  const map: Record<number, string> = {
    0: 'sun',
    1: 'mon',
    2: 'tue',
    3: 'wed',
    4: 'thu',
    5: 'fri',
    6: 'sat',
  };
  const todayId = map[todayJsDay];
  return week.days.find((d) => d.dayId === todayId) ?? null;
}

export function getNextTrainingDay(
  plan: Plan,
  currentWeek: number
): PlannedDay | null {
  const week = plan.weeks.find((w) => w.weekNumber === currentWeek);
  if (!week) return null;
  return week.days.find((d) => d.kind !== 'Rest') ?? null;
}