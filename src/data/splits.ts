// ============================================================
// IRON SOUL — Split Templates
// src/data/splits.ts
//
// Each split defines a week's structure: which days train what,
// using exercise SLOTS (not specific exercises). The plan generator
// fills each slot with a concrete exercise from exercises.ts based
// on the user's equipment, level, and weak areas.
// ============================================================

import { DaysPerWeek, TrainingLevel } from '@/store/appStore';
import { MuscleGroup, MovementPattern } from './exercises';

export type DayKind =
  | 'FullBody'
  | 'Push'
  | 'Pull'
  | 'Legs'
  | 'Upper'
  | 'Lower'
  | 'Rest';

export interface ExerciseSlot {
  // Either match by movement pattern OR by primary muscle.
  // Pattern is preferred for compound lifts (clearer intent).
  pattern?: MovementPattern;
  primaryMuscle?: MuscleGroup;
  // Whether this slot prefers a compound lift
  preferCompound?: boolean;
  // Default sets — generator may adjust by level/phase
  baseSets: number;
}

export interface SplitDay {
  dayId: string; // unique within the week, e.g. 'mon', 'tue'
  label: string; // 'Monday', 'Tuesday'
  kind: DayKind;
  slots: ExerciseSlot[]; // empty for rest days
}

export interface Split {
  id: string;
  daysPerWeek: DaysPerWeek;
  description: string;
  days: SplitDay[]; // always 7 days, rest days included
}

// ─── 3-DAY: FULL BODY A/B/A ─────────────────────────────────────────────

const FULL_BODY_A: ExerciseSlot[] = [
  { pattern: 'SquatPattern', preferCompound: true, baseSets: 3 },
  { pattern: 'HorizontalPush', preferCompound: true, baseSets: 3 },
  { pattern: 'HorizontalPull', preferCompound: true, baseSets: 3 },
  { primaryMuscle: 'Hamstrings', baseSets: 3 },
  { primaryMuscle: 'Core', baseSets: 3 },
];

const FULL_BODY_B: ExerciseSlot[] = [
  { pattern: 'HingePattern', preferCompound: true, baseSets: 3 },
  { pattern: 'VerticalPush', preferCompound: true, baseSets: 3 },
  { pattern: 'VerticalPull', preferCompound: true, baseSets: 3 },
  { primaryMuscle: 'Quads', baseSets: 3 },
  { primaryMuscle: 'Core', baseSets: 3 },
];

export const SPLIT_3_DAY: Split = {
  id: 'fullbody_3',
  daysPerWeek: 3,
  description: 'Full Body A / B / A — three sessions per week with full recovery',
  days: [
    { dayId: 'mon', label: 'Monday', kind: 'FullBody', slots: FULL_BODY_A },
    { dayId: 'tue', label: 'Tuesday', kind: 'Rest', slots: [] },
    { dayId: 'wed', label: 'Wednesday', kind: 'FullBody', slots: FULL_BODY_B },
    { dayId: 'thu', label: 'Thursday', kind: 'Rest', slots: [] },
    { dayId: 'fri', label: 'Friday', kind: 'FullBody', slots: FULL_BODY_A },
    { dayId: 'sat', label: 'Saturday', kind: 'Rest', slots: [] },
    { dayId: 'sun', label: 'Sunday', kind: 'Rest', slots: [] },
  ],
};

// ─── 4-DAY: UPPER / LOWER ───────────────────────────────────────────────

const UPPER_A: ExerciseSlot[] = [
  { pattern: 'HorizontalPush', preferCompound: true, baseSets: 4 },
  { pattern: 'HorizontalPull', preferCompound: true, baseSets: 4 },
  { pattern: 'VerticalPush', preferCompound: true, baseSets: 3 },
  { pattern: 'VerticalPull', preferCompound: true, baseSets: 3 },
  { primaryMuscle: 'Biceps', baseSets: 3 },
  { primaryMuscle: 'Triceps', baseSets: 3 },
];

const LOWER_A: ExerciseSlot[] = [
  { pattern: 'SquatPattern', preferCompound: true, baseSets: 4 },
  { pattern: 'HingePattern', preferCompound: true, baseSets: 3 },
  { primaryMuscle: 'Quads', baseSets: 3 },
  { primaryMuscle: 'Hamstrings', baseSets: 3 },
  { primaryMuscle: 'Calves', baseSets: 3 },
  { primaryMuscle: 'Core', baseSets: 3 },
];

export const SPLIT_4_DAY: Split = {
  id: 'upper_lower_4',
  daysPerWeek: 4,
  description: 'Upper / Lower — four sessions, two of each',
  days: [
    { dayId: 'mon', label: 'Monday', kind: 'Upper', slots: UPPER_A },
    { dayId: 'tue', label: 'Tuesday', kind: 'Lower', slots: LOWER_A },
    { dayId: 'wed', label: 'Wednesday', kind: 'Rest', slots: [] },
    { dayId: 'thu', label: 'Thursday', kind: 'Upper', slots: UPPER_A },
    { dayId: 'fri', label: 'Friday', kind: 'Lower', slots: LOWER_A },
    { dayId: 'sat', label: 'Saturday', kind: 'Rest', slots: [] },
    { dayId: 'sun', label: 'Sunday', kind: 'Rest', slots: [] },
  ],
};

// ─── 5-DAY: PUSH / PULL / LEGS / UPPER / LOWER ──────────────────────────

const PUSH_DAY: ExerciseSlot[] = [
  { pattern: 'HorizontalPush', preferCompound: true, baseSets: 4 },
  { pattern: 'VerticalPush', preferCompound: true, baseSets: 3 },
  { primaryMuscle: 'Chest', baseSets: 3 },
  { primaryMuscle: 'Shoulders', baseSets: 3 },
  { primaryMuscle: 'Triceps', baseSets: 3 },
];

const PULL_DAY: ExerciseSlot[] = [
  { pattern: 'VerticalPull', preferCompound: true, baseSets: 4 },
  { pattern: 'HorizontalPull', preferCompound: true, baseSets: 4 },
  { primaryMuscle: 'Back', baseSets: 3 },
  { primaryMuscle: 'Biceps', baseSets: 3 },
  { primaryMuscle: 'Biceps', baseSets: 3 },
];

const LEGS_DAY: ExerciseSlot[] = [
  { pattern: 'SquatPattern', preferCompound: true, baseSets: 4 },
  { pattern: 'HingePattern', preferCompound: true, baseSets: 3 },
  { primaryMuscle: 'Quads', baseSets: 3 },
  { primaryMuscle: 'Hamstrings', baseSets: 3 },
  { primaryMuscle: 'Calves', baseSets: 3 },
  { primaryMuscle: 'Core', baseSets: 3 },
];

export const SPLIT_5_DAY: Split = {
  id: 'ppl_ul_5',
  daysPerWeek: 5,
  description: 'Push / Pull / Legs / Upper / Lower — five sessions',
  days: [
    { dayId: 'mon', label: 'Monday', kind: 'Push', slots: PUSH_DAY },
    { dayId: 'tue', label: 'Tuesday', kind: 'Pull', slots: PULL_DAY },
    { dayId: 'wed', label: 'Wednesday', kind: 'Legs', slots: LEGS_DAY },
    { dayId: 'thu', label: 'Thursday', kind: 'Rest', slots: [] },
    { dayId: 'fri', label: 'Friday', kind: 'Upper', slots: UPPER_A },
    { dayId: 'sat', label: 'Saturday', kind: 'Lower', slots: LOWER_A },
    { dayId: 'sun', label: 'Sunday', kind: 'Rest', slots: [] },
  ],
};

// ─── 6-DAY: PUSH / PULL / LEGS x2 ───────────────────────────────────────

export const SPLIT_6_DAY: Split = {
  id: 'ppl_6',
  daysPerWeek: 6,
  description: 'Push / Pull / Legs twice through — six sessions',
  days: [
    { dayId: 'mon', label: 'Monday', kind: 'Push', slots: PUSH_DAY },
    { dayId: 'tue', label: 'Tuesday', kind: 'Pull', slots: PULL_DAY },
    { dayId: 'wed', label: 'Wednesday', kind: 'Legs', slots: LEGS_DAY },
    { dayId: 'thu', label: 'Thursday', kind: 'Push', slots: PUSH_DAY },
    { dayId: 'fri', label: 'Friday', kind: 'Pull', slots: PULL_DAY },
    { dayId: 'sat', label: 'Saturday', kind: 'Legs', slots: LEGS_DAY },
    { dayId: 'sun', label: 'Sunday', kind: 'Rest', slots: [] },
  ],
};
// ─── Selector ───────────────────────────────────────────────────────────

export function getSplit(daysPerWeek: DaysPerWeek): Split {
    switch (daysPerWeek) {
      case 3:
        return SPLIT_3_DAY;
      case 4:
        return SPLIT_4_DAY;
      case 5:
        return SPLIT_5_DAY;
      case 6:
        return SPLIT_6_DAY;
    }
  }
  
  export function setMultiplier(level: TrainingLevel): number {
    switch (level) {
      case 'Beginner':
        return 0.85;
      case 'Intermediate':
        return 1.0;
      case 'Advanced':
        return 1.15;
    }
  }