// ============================================================
// IRON SOUL — Exercise Library
// src/data/exercises.ts
//
// Curated exercises tagged by muscle, equipment, and minimum level.
// The plan generator filters this list by the user's equipment and
// level, then picks one exercise per slot in their split.
// ============================================================

import { Equipment, TrainingLevel } from '@/store/appStore';

export type MuscleGroup =
  | 'Chest'
  | 'Back'
  | 'Shoulders'
  | 'Biceps'
  | 'Triceps'
  | 'Quads'
  | 'Hamstrings'
  | 'Glutes'
  | 'Calves'
  | 'Core';

export type MovementPattern =
  | 'HorizontalPush'
  | 'HorizontalPull'
  | 'VerticalPush'
  | 'VerticalPull'
  | 'SquatPattern'
  | 'HingePattern'
  | 'LungePattern'
  | 'Isolation'
  | 'Core';

export interface Exercise {
  id: string;
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  pattern: MovementPattern;
  equipment: Equipment[]; // exercise is available if user has any of these
  minLevel: TrainingLevel; // beginners can't do exercises requiring "Advanced"
  defaultRepRange: [number, number]; // [min, max]
  defaultRestSec: number;
  cue: string; // one-line coaching cue
  substitutes: string[]; // ids of substitute exercises
  isCompound: boolean;
}

// Helper for level ordering
const LEVEL_RANK: Record<TrainingLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

export function meetsLevel(
  userLevel: TrainingLevel,
  required: TrainingLevel
): boolean {
  return LEVEL_RANK[userLevel] >= LEVEL_RANK[required];
}

export function hasEquipment(
  userEquipment: Equipment,
  required: Equipment[]
): boolean {
  return required.includes(userEquipment);
}

export const EXERCISES: Exercise[] = [
  // ─── CHEST / HORIZONTAL PUSH ────────────────────────────────────────
  {
    id: 'bench_press',
    name: 'Barbell Bench Press',
    primaryMuscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    pattern: 'HorizontalPush',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Beginner',
    defaultRepRange: [5, 8],
    defaultRestSec: 150,
    cue: 'Pause one second on the chest. Drive feet through floor.',
    substitutes: ['db_bench_press', 'incline_bench_press'],
    isCompound: true,
  },
  {
    id: 'db_bench_press',
    name: 'Dumbbell Bench Press',
    primaryMuscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    pattern: 'HorizontalPush',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 120,
    cue: 'Lower under control. Drive the dumbbells together at the top.',
    substitutes: ['bench_press', 'incline_db_press'],
    isCompound: true,
  },
  {
    id: 'incline_bench_press',
    name: 'Incline Barbell Bench',
    primaryMuscle: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    pattern: 'HorizontalPush',
    equipment: ['FullGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [6, 10],
    defaultRestSec: 150,
    cue: 'Set bench to 30°. Bar tracks over upper chest.',
    substitutes: ['incline_db_press', 'bench_press'],
    isCompound: true,
  },
  {
    id: 'incline_db_press',
    name: 'Incline Dumbbell Press',
    primaryMuscle: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    pattern: 'HorizontalPush',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 120,
    cue: 'Bench at 30°. Squeeze the chest at the top.',
    substitutes: ['incline_bench_press', 'db_bench_press'],
    isCompound: true,
  },
  {
    id: 'cable_fly',
    name: 'Cable Chest Fly',
    primaryMuscle: 'Chest',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 15],
    defaultRestSec: 75,
    cue: 'Slight elbow bend. Hug a tree at the bottom.',
    substitutes: ['db_bench_press'],
    isCompound: false,
  },

  // ─── BACK / PULL ───────────────────────────────────────────────────
  {
    id: 'pull_up',
    name: 'Pull-up',
    primaryMuscle: 'Back',
    secondaryMuscles: ['Biceps'],
    pattern: 'VerticalPull',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [5, 10],
    defaultRestSec: 120,
    cue: 'Lead with the chest. Drive elbows down and back.',
    substitutes: ['lat_pulldown', 'chin_up'],
    isCompound: true,
  },
  {
    id: 'chin_up',
    name: 'Chin-up',
    primaryMuscle: 'Back',
    secondaryMuscles: ['Biceps'],
    pattern: 'VerticalPull',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Beginner',
    defaultRepRange: [5, 10],
    defaultRestSec: 120,
    cue: 'Underhand grip. Pull until chin clears the bar.',
    substitutes: ['lat_pulldown', 'pull_up'],
    isCompound: true,
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown',
    primaryMuscle: 'Back',
    secondaryMuscles: ['Biceps'],
    pattern: 'VerticalPull',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 90,
    cue: 'Lean back slightly. Pull bar to upper chest.',
    substitutes: ['pull_up', 'chin_up'],
    isCompound: true,
  },
  {
    id: 'barbell_row',
    name: 'Barbell Row',
    primaryMuscle: 'Back',
    secondaryMuscles: ['Biceps'],
    pattern: 'HorizontalPull',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [6, 10],
    defaultRestSec: 120,
    cue: 'Hinge at hips. Pull bar to lower ribs. No body english.',
    substitutes: ['db_row', 'cable_row'],
    isCompound: true,
  },
  {
    id: 'db_row',
    name: 'Single-arm Dumbbell Row',
    primaryMuscle: 'Back',
    secondaryMuscles: ['Biceps'],
    pattern: 'HorizontalPull',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 75,
    cue: 'Pull elbow toward hip. Don\'t rotate the torso.',
    substitutes: ['barbell_row', 'cable_row'],
    isCompound: true,
  },
  {
    id: 'cable_row',
    name: 'Seated Cable Row',
    primaryMuscle: 'Back',
    secondaryMuscles: ['Biceps'],
    pattern: 'HorizontalPull',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 90,
    cue: 'Chest tall. Pull handles to the abdomen.',
    substitutes: ['barbell_row', 'db_row'],
    isCompound: true,
  },
  {
    id: 'face_pull',
    name: 'Face Pull',
    primaryMuscle: 'Shoulders',
    secondaryMuscles: ['Back'],
    pattern: 'Isolation',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [12, 15],
    defaultRestSec: 60,
    cue: 'Pull rope to forehead. External rotation at the end.',
    substitutes: [],
    isCompound: false,
  },

  // ─── SHOULDERS / VERTICAL PUSH ─────────────────────────────────────
  {
    id: 'overhead_press',
    name: 'Standing Overhead Press',
    primaryMuscle: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    pattern: 'VerticalPush',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [5, 8],
    defaultRestSec: 150,
    cue: 'Tight glutes and abs. Press straight up, head through at the top.',
    substitutes: ['db_shoulder_press', 'seated_db_press'],
    isCompound: true,
  },
  {
    id: 'db_shoulder_press',
    name: 'Dumbbell Shoulder Press',
    primaryMuscle: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    pattern: 'VerticalPush',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 90,
    cue: 'Press up and slightly in. Dumbbells touch at the top.',
    substitutes: ['overhead_press', 'seated_db_press'],
    isCompound: true,
  },
  {
    id: 'lateral_raise',
    name: 'Dumbbell Lateral Raise',
    primaryMuscle: 'Shoulders',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [12, 15],
    defaultRestSec: 60,
    cue: 'Lead with elbows. Stop just below shoulder height.',
    substitutes: ['cable_lateral_raise'],
    isCompound: false,
  },

  // ─── ARMS ──────────────────────────────────────────────────────────
  {
    id: 'db_curl',
    name: 'Dumbbell Curl',
    primaryMuscle: 'Biceps',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 12],
    defaultRestSec: 60,
    cue: 'No swing. Squeeze the bicep at the top.',
    substitutes: ['hammer_curl', 'barbell_curl'],
    isCompound: false,
  },
  {
    id: 'hammer_curl',
    name: 'Hammer Curl',
    primaryMuscle: 'Biceps',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 12],
    defaultRestSec: 60,
    cue: 'Neutral grip. Brachialis does the work.',
    substitutes: ['db_curl'],
    isCompound: false,
  },
  {
    id: 'tricep_pushdown',
    name: 'Cable Tricep Pushdown',
    primaryMuscle: 'Triceps',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 15],
    defaultRestSec: 60,
    cue: 'Elbows pinned. Full lockout at the bottom.',
    substitutes: ['overhead_tricep_extension'],
    isCompound: false,
  },
  {
    id: 'overhead_tricep_extension',
    name: 'Overhead Tricep Extension',
    primaryMuscle: 'Triceps',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 12],
    defaultRestSec: 60,
    cue: 'Elbows tucked. Slow eccentric, full stretch.',
    substitutes: ['tricep_pushdown'],
    isCompound: false,
  },

  // ─── LEGS / SQUAT ──────────────────────────────────────────────────
  {
    id: 'back_squat',
    name: 'Barbell Back Squat',
    primaryMuscle: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    pattern: 'SquatPattern',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [5, 8],
    defaultRestSec: 180,
    cue: 'Brace hard. Sit between your hips. Drive the floor away.',
    substitutes: ['front_squat', 'leg_press', 'goblet_squat'],
    isCompound: true,
  },
  {
    id: 'front_squat',
    name: 'Front Squat',
    primaryMuscle: 'Quads',
    secondaryMuscles: ['Glutes'],
    pattern: 'SquatPattern',
    equipment: ['FullGym'],
    minLevel: 'Advanced',
    defaultRepRange: [5, 8],
    defaultRestSec: 180,
    cue: 'Elbows up. Stay tall through the bottom.',
    substitutes: ['back_squat', 'leg_press'],
    isCompound: true,
  },
  {
    id: 'goblet_squat',
    name: 'Goblet Squat',
    primaryMuscle: 'Quads',
    secondaryMuscles: ['Glutes'],
    pattern: 'SquatPattern',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 90,
    cue: 'Elbows inside knees. Sit straight down.',
    substitutes: ['back_squat', 'bulgarian_split_squat'],
    isCompound: true,
  },
  {
    id: 'leg_press',
    name: 'Leg Press',
    primaryMuscle: 'Quads',
    secondaryMuscles: ['Glutes'],
    pattern: 'SquatPattern',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 120,
    cue: 'Feet shoulder-width. Don\'t lock the knees at the top.',
    substitutes: ['back_squat', 'goblet_squat'],
    isCompound: true,
  },
  {
    id: 'bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    primaryMuscle: 'Quads',
    secondaryMuscles: ['Glutes'],
    pattern: 'LungePattern',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Intermediate',
    defaultRepRange: [8, 12],
    defaultRestSec: 90,
    cue: 'Front foot does the work. Drop straight down.',
    substitutes: ['lunge', 'leg_press'],
    isCompound: true,
  },

  // ─── LEGS / HINGE ──────────────────────────────────────────────────
  {
    id: 'deadlift',
    name: 'Conventional Deadlift',
    primaryMuscle: 'Hamstrings',
    secondaryMuscles: ['Glutes', 'Back'],
    pattern: 'HingePattern',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [3, 6],
    defaultRestSec: 180,
    cue: 'Bar over mid-foot. Push the floor. Stand tall.',
    substitutes: ['romanian_deadlift', 'trap_bar_deadlift'],
    isCompound: true,
  },
  {
    id: 'romanian_deadlift',
    name: 'Romanian Deadlift',
    primaryMuscle: 'Hamstrings',
    secondaryMuscles: ['Glutes'],
    pattern: 'HingePattern',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 10],
    defaultRestSec: 120,
    cue: 'Push hips back. Bar slides down the thighs.',
    substitutes: ['deadlift', 'good_morning'],
    isCompound: true,
  },
  {
    id: 'leg_curl',
    name: 'Lying Leg Curl',
    primaryMuscle: 'Hamstrings',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 15],
    defaultRestSec: 75,
    cue: 'Drive heels to glutes. Slow eccentric.',
    substitutes: ['romanian_deadlift'],
    isCompound: false,
  },
  {
    id: 'leg_extension',
    name: 'Leg Extension',
    primaryMuscle: 'Quads',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [10, 15],
    defaultRestSec: 75,
    cue: 'Pause at the top. Squeeze the quad.',
    substitutes: [],
    isCompound: false,
  },
  {
    id: 'lunge',
    name: 'Walking Lunge',
    primaryMuscle: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    pattern: 'LungePattern',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [8, 12],
    defaultRestSec: 90,
    cue: 'Long stride. Drop the back knee toward the floor.',
    substitutes: ['bulgarian_split_squat'],
    isCompound: true,
  },
  {
    id: 'calf_raise',
    name: 'Standing Calf Raise',
    primaryMuscle: 'Calves',
    secondaryMuscles: [],
    pattern: 'Isolation',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [12, 20],
    defaultRestSec: 60,
    cue: 'Full stretch at the bottom. Pause at the top.',
    substitutes: [],
    isCompound: false,
  },

  // ─── CORE ──────────────────────────────────────────────────────────
  {
    id: 'hanging_leg_raise',
    name: 'Hanging Leg Raise',
    primaryMuscle: 'Core',
    secondaryMuscles: [],
    pattern: 'Core',
    equipment: ['FullGym', 'HomeGym'],
    minLevel: 'Intermediate',
    defaultRepRange: [8, 12],
    defaultRestSec: 60,
    cue: 'No swing. Bring knees to chest with control.',
    substitutes: ['cable_crunch', 'plank'],
    isCompound: false,
  },
  {
    id: 'cable_crunch',
    name: 'Cable Crunch',
    primaryMuscle: 'Core',
    secondaryMuscles: [],
    pattern: 'Core',
    equipment: ['FullGym'],
    minLevel: 'Beginner',
    defaultRepRange: [12, 15],
    defaultRestSec: 60,
    cue: 'Curl down. Crunch the ribs to the hips.',
    substitutes: ['hanging_leg_raise', 'plank'],
    isCompound: false,
  },
  {
    id: 'plank',
    name: 'Plank',
    primaryMuscle: 'Core',
    secondaryMuscles: [],
    pattern: 'Core',
    equipment: ['FullGym', 'HomeGym', 'Dumbbells'],
    minLevel: 'Beginner',
    defaultRepRange: [30, 60], // seconds, treated as reps for storage
    defaultRestSec: 45,
    cue: 'Tight glutes and abs. Body in one line.',
    substitutes: ['cable_crunch'],
    isCompound: false,
  },
];

// ─── Lookups ──────────────────────────────────────────────────────────

export function findExercise(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id);
}

export function exercisesByMuscle(
  muscle: MuscleGroup,
  equipment: Equipment,
  level: TrainingLevel
): Exercise[] {
  return EXERCISES.filter(
    (e) =>
      e.primaryMuscle === muscle &&
      hasEquipment(equipment, e.equipment) &&
      meetsLevel(level, e.minLevel)
  );
}

export function exercisesByPattern(
  pattern: MovementPattern,
  equipment: Equipment,
  level: TrainingLevel
): Exercise[] {
  return EXERCISES.filter(
    (e) =>
      e.pattern === pattern &&
      hasEquipment(equipment, e.equipment) &&
      meetsLevel(level, e.minLevel)
  );
}