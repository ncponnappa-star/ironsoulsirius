// ============================================================
// IRON SOUL SIRIUS — Complete Program Data
// Drop this into src/data/programData.ts in your Lovable project
// ============================================================

export interface WarmupItem {
  name: string;
  detail: string;
  badge: string;
}

export interface CardioActivation {
  icon: string;
  name: string;
  detail: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: number;
  note: string;
}

export interface WorkoutDay {
  id: string;
  day: string;
  name: string;
  focus: string;
  tag: 'push' | 'pull' | 'legs' | 'upper' | 'lower' | 'cardio' | 'rest';
  cardio: CardioActivation | null;
  warmup: WarmupItem[];
  exercises: Exercise[];
}

export interface MealItem {
  emoji: string;
  name: string;
  time: string;
  desc: string;
  cals: string;
}

export interface PreGymPhase {
  phase: string;
  items: { name: string; badge: string }[];
}

// ── PROGRAM DAYS ────────────────────────────────────────────
export const PROGRAM_DAYS: WorkoutDay[] = [
  {
    id: 'push', day: 'MON', name: 'PUSH', focus: 'Chest · Shoulders · Triceps', tag: 'push',
    cardio: { icon: '🚣', name: 'Rowing Machine', detail: '5 min low resistance — warms chest, shoulders & lats simultaneously' },
    warmup: [
      { name: 'Arm Circles', detail: 'Forward & backward, increasing range of motion', badge: '30s each' },
      { name: 'Chest Opener Stretch', detail: 'Hands interlaced behind back, open chest — hold', badge: '3×20s' },
      { name: 'Thoracic Rotation', detail: 'Seated or kneeling, rotate upper back each side', badge: '10 each' },
      { name: 'Band Pull-Aparts', detail: 'Light band, arms straight in front — prime rear delts', badge: '3×15' },
      { name: 'External Rotation (Band)', detail: 'Elbow at 90°, rotate outward — rotator cuff activation', badge: '2×15 each' },
      { name: 'Wall Slides', detail: 'Back flat on wall, slide arms up & down — scapular control', badge: '2×10' },
      { name: 'Face Pulls (Light Cable)', detail: '~40% of working weight — prime rear delt before pressing', badge: '2×20' },
      { name: 'Ramp-Up: Incline DB Press', detail: '40% of working weight ×15 → 60% ×10 → 80% ×5', badge: '3 sets' },
    ],
    exercises: [
      { name: 'Incline Dumbbell Press', sets: 4, reps: '8-10', rest: 90, note: '45° angle, controlled descent' },
      { name: 'Flat Barbell Bench Press', sets: 4, reps: '8-10', rest: 90, note: "Retract scapula, don't flare elbows" },
      { name: 'Cable Fly / Machine Chest Fly', sets: 3, reps: '12-15', rest: 60, note: 'Full stretch, feel the pec' },
      { name: 'Seated DB Shoulder Press', sets: 4, reps: '10-12', rest: 90, note: 'Stop at ear level — shoulder safe' },
      { name: 'Lateral Raises (Cable or DB)', sets: 4, reps: '15-20', rest: 60, note: 'Lead with elbow, slight forward tilt' },
      { name: 'Face Pulls', sets: 3, reps: '20', rest: 60, note: '⚠️ Shoulder health — never skip' },
      { name: 'Rope Tricep Pushdown', sets: 3, reps: '15-18', rest: 60, note: 'Keep elbows fixed at sides' },
      { name: 'Overhead DB Tricep Extension', sets: 3, reps: '12-15', rest: 60, note: 'Light weight, full range' },
    ],
  },
  {
    id: 'pull', day: 'TUE', name: 'PULL', focus: 'Back · Biceps · Rear Delts', tag: 'pull',
    cardio: { icon: '🚣', name: 'Rowing Machine', detail: '5 min — mimics the pulling pattern at low intensity. Warms lats, rhomboids, biceps.' },
    warmup: [
      { name: 'Jump Rope or Rowing (easy)', detail: 'Light pace — raise core temp and heart rate', badge: '3 min' },
      { name: 'Cat-Cow Stretch', detail: 'On hands & knees, flex and extend spine slowly', badge: '2×10' },
      { name: 'Hip Flexor Stretch', detail: 'Kneeling lunge, each side — opens hip for deadlift hinge', badge: '30s each' },
      { name: 'Resistance Band Row', detail: 'Light band around post — prime lats & rhomboids', badge: '2×15' },
      { name: 'Good Mornings (Bodyweight)', detail: 'Hands behind head, hinge at hip — hamstring & lower back activation', badge: '2×12' },
      { name: 'Dead Hang (Bar)', detail: 'Hang from pull-up bar — decompress spine, grip activation', badge: '2×20s' },
      { name: 'Scapular Pull-Ups', detail: 'Hang from bar, retract scapula without bending elbows', badge: '2×10' },
      { name: 'Ramp-Up: Deadlift', detail: '40% of working weight ×8 → 60% ×5 → 80% ×3', badge: '3 sets' },
    ],
    exercises: [
      { name: 'Romanian / Conv. Deadlift', sets: 4, reps: '6-8', rest: 120, note: 'Hip hinge, brace core, neutral spine' },
      { name: 'Weighted Pull-Ups / Lat Pulldown', sets: 4, reps: '8-10', rest: 90, note: 'Full stretch at top, drive elbows down' },
      { name: 'Seated Cable Row (Wide Grip)', sets: 4, reps: '10-12', rest: 90, note: 'Chest proud, squeeze at peak contraction' },
      { name: 'Single-Arm DB Row', sets: 3, reps: '12-15', rest: 60, note: 'Full range, feel lat stretch at bottom' },
      { name: 'Reverse Pec Deck / Rear Delt Fly', sets: 4, reps: '15-20', rest: 60, note: 'Rear delt priority — shoulder health' },
      { name: 'EZ-Bar Bicep Curl', sets: 3, reps: '10-12', rest: 60, note: 'No swinging, strict form always' },
      { name: 'Hammer Curl', sets: 3, reps: '12-15', rest: 60, note: 'Targets brachialis, adds arm thickness' },
      { name: 'Band Pull-Aparts', sets: 3, reps: '25', rest: 45, note: 'Posture & rotator cuff maintenance' },
    ],
  },
  {
    id: 'legs', day: 'WED', name: 'LEGS', focus: 'Knee-Friendly Lower Body', tag: 'legs',
    cardio: { icon: '🚴', name: 'Stationary Bike', detail: '⚠️ MANDATORY for knee day. 5 min low resistance — floods knee joint with synovial fluid. DO NOT use treadmill.' },
    warmup: [
      { name: 'Stationary Bike (easy)', detail: 'Low resistance, full pedal stroke — lubricates knee joint', badge: '5 min' },
      { name: 'Terminal Knee Extension (Band)', detail: 'Band around back of knee, extend fully — VMO activation', badge: '3×15 each' },
      { name: 'Clamshells (Band)', detail: 'Side-lying, band above knees — glute med activation prevents knee cave', badge: '2×20 each' },
      { name: 'Glute Bridge (Bodyweight)', detail: 'Drive hips up, squeeze glutes at top — activate posterior chain', badge: '2×15' },
      { name: 'Ankle Circles + Calf Stretch', detail: 'Full range ankle circles, then wall calf stretch', badge: '30s each' },
      { name: 'Quad Stretch + IT Band', detail: 'Standing quad stretch + lateral leg swing', badge: '30s each' },
      { name: 'Ramp-Up: Hip Thrust', detail: 'Bodyweight ×15 → 40% ×12 → 70% ×8', badge: '3 sets' },
    ],
    exercises: [
      { name: 'Hip Thrust (Barbell)', sets: 4, reps: '10-12', rest: 90, note: 'King of glute activation — knee safe' },
      { name: 'Hack Squat (Partial ROM)', sets: 4, reps: '10-12', rest: 90, note: '⚠️ Only go to 90°, no deeper' },
      { name: 'Romanian Deadlift', sets: 4, reps: '10-12', rest: 90, note: 'Hamstring stretch, soft knee bend' },
      { name: 'Leg Press (Feet High & Wide)', sets: 3, reps: '15', rest: 90, note: '⚠️ High foot placement = knee protection' },
      { name: 'Walking Lunges (Short Step)', sets: 3, reps: '12 each', rest: 75, note: "Controlled, don't let knee cave" },
      { name: 'Seated Leg Curl', sets: 4, reps: '12-15', rest: 60, note: 'Slow 3-sec eccentric' },
      { name: 'Calf Raises (Seated + Standing)', sets: 4, reps: '20-25', rest: 60, note: 'Full range, pause at bottom' },
      { name: 'Tibialis Raises', sets: 2, reps: '20', rest: 45, note: '⚠️ Knee prehab — do not skip' },
    ],
  },
  {
    id: 'upper', day: 'THU', name: 'UPPER', focus: 'Strength & Hypertrophy', tag: 'upper',
    cardio: { icon: '🚣', name: 'Rowing Machine', detail: '5 min — full upper body activation before heavy compounds' },
    warmup: [
      { name: 'Thoracic Extension (Foam Roller)', detail: 'Roll T-spine, pause at tight spots — opens chest for pressing', badge: '60s' },
      { name: 'Doorway / Cable Chest Stretch', detail: 'Static pec stretch, 2 angles (low & high) — releases pec minor', badge: '30s each' },
      { name: 'Shoulder CARs (Controlled Articular Rotations)', detail: 'Slow, full shoulder circles — joint lubrication', badge: '5 each dir.' },
      { name: 'Band Pull-Aparts', detail: 'Rear delt prime before any pressing', badge: '3×15' },
      { name: 'Scapular Push-Ups', detail: 'Protract & retract shoulder blades — shoulder stability', badge: '2×12' },
      { name: 'Light Cable Row', detail: '~30% working weight — upper back & rear delt activation', badge: '2×15' },
      { name: 'Ramp-Up: Dips', detail: 'Bodyweight ×10 → Light added weight ×6. Check shoulder feel.', badge: '2 sets' },
    ],
    exercises: [
      { name: 'Weighted Dips (Chest Forward)', sets: 4, reps: '8-10', rest: 90, note: 'Skip if shoulder pain today' },
      { name: 'T-Bar Row / Chest-Supported Row', sets: 4, reps: '8-10', rest: 90, note: 'Heavy compound pull' },
      { name: 'Incline DB Fly', sets: 3, reps: '12-15', rest: 60, note: 'Stretch the pec, light weight' },
      { name: 'Cable Lateral Raise', sets: 4, reps: '15-20', rest: 60, note: 'Continuous tension, no swinging' },
      { name: 'Barbell / Machine Row', sets: 3, reps: '12', rest: 75, note: 'Upper back thickness' },
      { name: 'Incline DB Curl', sets: 3, reps: '12-15', rest: 60, note: 'Long head bicep focus' },
      { name: 'Skullcrushers (EZ Bar)', sets: 3, reps: '12-15', rest: 60, note: 'Long head tricep, elbows in' },
      { name: 'Face Pull + Shrug Superset', sets: 3, reps: '20/15', rest: 60, note: 'Trap + rear delt combo' },
    ],
  },
  {
    id: 'lower', day: 'FRI', name: 'LOWER', focus: 'Glutes · Hamstrings · Calves', tag: 'lower',
    cardio: { icon: '🚴', name: 'Stationary Bike', detail: '5 min gentle pace — warms glutes, quads, hamstrings. Low resistance only.' },
    warmup: [
      { name: 'Stationary Bike or Light Jog', detail: 'Raise body temp, get blood to lower body', badge: '3 min' },
      { name: '90/90 Hip Stretch', detail: 'Both hips in 90° position, sit tall — deep hip capsule release', badge: '60s each' },
      { name: 'Glute Bridge (Banded)', detail: 'Band above knees — glute med + max activation before sumo', badge: '2×15' },
      { name: 'Romanian Deadlift (Bodyweight)', detail: 'Slow hinge, feel hamstring length — teach the pattern cold', badge: '2×10' },
      { name: 'Lateral Band Walk', detail: 'Band above knees, step side to side — hip abductor activation', badge: '2×15 each' },
      { name: 'Ankle Dorsiflexion Stretch', detail: 'Foot on wall or step — improves knee tracking in split squat', badge: '30s each' },
      { name: 'Ramp-Up: Sumo Deadlift', detail: '40% ×8 → 65% ×5 → 80% ×3', badge: '3 sets' },
    ],
    exercises: [
      { name: 'Sumo Deadlift', sets: 4, reps: '6-8', rest: 120, note: 'Wider stance reduces knee stress' },
      { name: 'Bulgarian Split Squat (Short ROM)', sets: 4, reps: '10 each', rest: 90, note: '⚠️ Stop before knee pain' },
      { name: 'Cable Pull-Through', sets: 4, reps: '15-20', rest: 60, note: 'Hip hinge, glute focus' },
      { name: 'Lying Leg Curl', sets: 4, reps: '12-15', rest: 75, note: 'Slow 3-sec eccentric — hamstring focus' },
      { name: 'Step-Ups (Low Box)', sets: 3, reps: '12 each', rest: 60, note: '⚠️ Low box = knee friendly' },
      { name: 'Glute Kickback Machine', sets: 3, reps: '15-20', rest: 60, note: 'Full contraction at top' },
      { name: 'Standing Calf Raises', sets: 5, reps: '20', rest: 45, note: 'Loaded, full stretch at bottom' },
      { name: 'Tibialis + Ankle Circles', sets: 2, reps: '15+20', rest: 45, note: 'Joint prehab' },
    ],
  },
  {
    id: 'cardio', day: 'SAT', name: 'CARDIO', focus: 'Full Body + Core', tag: 'cardio',
    cardio: { icon: '🚴', name: 'Stationary Bike', detail: '3 min easy — get blood flowing. The treadmill incline walk IS your main session.' },
    warmup: [
      { name: "World's Greatest Stretch", detail: 'Lunge + thoracic rotation + reach — full body in one move', badge: '5 each side' },
      { name: 'Hip Circles (Standing)', detail: 'Hands on hips, large slow circles — hip joint lubrication', badge: '10 each dir.' },
      { name: 'Inchworm Walk-Out', detail: 'Hinge, walk hands to plank, walk back — spine + hamstring prep', badge: '5 reps' },
      { name: 'Arm Swings (Cross-Body)', detail: 'Loosen shoulder girdle before battle ropes', badge: '20 reps' },
    ],
    exercises: [
      { name: 'Incline Treadmill Walk', sets: 1, reps: '15 min', rest: 0, note: '4.5-5 km/h, 8-10% incline' },
      { name: 'Rowing Machine', sets: 1, reps: '10 min', rest: 0, note: 'Moderate-high intensity' },
      { name: 'Battle Ropes (30s on/30s off)', sets: 10, reps: '30s', rest: 30, note: 'Shoulder-friendly cardio' },
      { name: 'Stationary Bike', sets: 1, reps: '10 min', rest: 0, note: 'Moderate pace, knee recovery' },
      { name: 'Dead Bug', sets: 3, reps: '45s', rest: 15, note: 'Lumbar stability' },
      { name: 'Plank (Front)', sets: 3, reps: '45s', rest: 15, note: 'Squeeze glutes throughout' },
      { name: 'Side Plank (each side)', sets: 3, reps: '30s each', rest: 15, note: 'Deep core stability' },
      { name: 'Cable Woodchop (Light)', sets: 3, reps: '45s', rest: 15, note: 'Oblique activation' },
    ],
  },
  {
    id: 'rest', day: 'SUN', name: 'REST', focus: 'Recovery & Mobility', tag: 'rest',
    cardio: null, warmup: [], exercises: [],
  },
];

// ── PRE-GYM FLOOR MOBILITY ───────────────────────────────────
export const PREGYM_MOBILITY: PreGymPhase[] = [
  {
    phase: 'Phase 1 — Core Temperature (3 min)',
    items: [
      { name: 'Jumping Jacks', badge: '2×30s' },
      { name: 'High Knees', badge: '2×20s' },
      { name: 'Arm Swings (fwd/back/cross-body)', badge: '30s each' },
      { name: 'Hip Circles', badge: '10 each dir.' },
      { name: 'Neck Rolls', badge: '5 each dir.' },
    ],
  },
  {
    phase: 'Phase 2 — Spinal Mobility (3 min)',
    items: [
      { name: 'Cat-Cow (3s hold each end)', badge: '10 reps' },
      { name: 'Thoracic Rotation', badge: '10 each' },
      { name: "World's Greatest Stretch", badge: '5 each side' },
      { name: 'Inchworm Walk-Out', badge: '6 reps' },
    ],
  },
  {
    phase: 'Phase 3 — Hip & Lower Body (3 min)',
    items: [
      { name: 'Hip Flexor Stretch (kneeling lunge)', badge: '30s each' },
      { name: '90/90 Hip Stretch', badge: '45s each' },
      { name: 'Leg Swings (fwd/back + lateral)', badge: '15 each dir.' },
      { name: 'Ankle Circles', badge: '15 each dir.' },
    ],
  },
  {
    phase: 'Phase 4 — Shoulder Mobility ⚠️ (2 min)',
    items: [
      { name: 'Shoulder CARs', badge: '5 each dir.' },
      { name: 'Band Pull-Aparts', badge: '20 reps' },
      { name: 'Wall Angels', badge: '10 reps' },
      { name: 'Doorway Chest Stretch', badge: '30s each' },
    ],
  },
];

// ── MEAL PLAN ────────────────────────────────────────────────
export const MEALS: MealItem[] = [
  { emoji: '🍳', name: 'Breakfast', time: '7:00–8:00 AM', desc: '4 whole eggs + 2 whites · 80g oats · Berries · Black coffee', cals: '~520' },
  { emoji: '⚡', name: 'Pre-Workout', time: '30-45 min before gym', desc: '1 banana · 30g whey in water OR rice cakes + peanut butter', cals: '~280' },
  { emoji: '💪', name: 'Post-Workout', time: 'Within 30 min after', desc: '50g whey · 150g white rice · Vegetables', cals: '~550' },
  { emoji: '🍗', name: 'Lunch / Dinner', time: 'Early afternoon', desc: '200g chicken/fish/lean beef · 1 cup rice or sweet potato · Salad', cals: '~680' },
  { emoji: '🥛', name: 'Evening Snack', time: '6:00–7:00 PM', desc: '200g Greek yogurt (0%) OR cottage cheese · Handful of nuts', cals: '~320' },
  { emoji: '🌙', name: 'Casein Hit', time: 'Before bed (optional)', desc: '30g casein protein OR 250g cottage cheese — slow digesting', cals: '~250' },
];

// ── EXERCISE LIBRARY ─────────────────────────────────────────
export const EXERCISE_LIBRARY = [
  { emoji: '🏋️', title: 'Incline DB Press', muscle: 'Chest', duration: '4 min', tag: 'push' },
  { emoji: '🔗', title: 'Cable Fly', muscle: 'Chest', duration: '3 min', tag: 'push' },
  { emoji: '💪', title: 'Face Pulls', muscle: 'Rear Delts', duration: '3 min', tag: 'push' },
  { emoji: '🏃', title: 'Lateral Raises', muscle: 'Shoulders', duration: '3 min', tag: 'push' },
  { emoji: '⬇️', title: 'Lat Pulldown', muscle: 'Back', duration: '4 min', tag: 'pull' },
  { emoji: '🚣', title: 'Seated Cable Row', muscle: 'Back', duration: '3 min', tag: 'pull' },
  { emoji: '⬆️', title: 'Pull-Ups', muscle: 'Back/Biceps', duration: '4 min', tag: 'pull' },
  { emoji: '🦵', title: 'Hip Thrust', muscle: 'Glutes', duration: '5 min', tag: 'legs' },
  { emoji: '🔄', title: 'Romanian Deadlift', muscle: 'Hamstrings', duration: '5 min', tag: 'legs' },
  { emoji: '🦴', title: 'Sumo Deadlift', muscle: 'Full Lower', duration: '6 min', tag: 'legs' },
  { emoji: '📐', title: 'Dead Bug', muscle: 'Core', duration: '3 min', tag: 'core' },
  { emoji: '🪨', title: 'Plank Variations', muscle: 'Core', duration: '4 min', tag: 'core' },
  { emoji: '🔀', title: 'Cable Woodchop', muscle: 'Obliques', duration: '3 min', tag: 'core' },
  { emoji: '🧘', title: "World's Greatest Stretch", muscle: 'Full Body', duration: '2 min', tag: 'mobility' },
  { emoji: '🤸', title: '90/90 Hip Stretch', muscle: 'Hips', duration: '3 min', tag: 'mobility' },
];

// ── COMMUNITY ────────────────────────────────────────────────
export const COMMUNITY_POSTS = [
  { user: 'Rahul M.', initials: 'R', color: '#4ecdc4', time: '2h ago', body: 'Day 15 done! Push day felt incredible today. Hit a new PR on incline DB press — 32kg each side for 8 clean reps 💪', achievement: { icon: '🏆', text: 'New Personal Record', sub: 'Incline DB Press: 32kg × 8' }, likes: 14, comments: 3 },
  { user: 'Priya K.', initials: 'P', color: '#a855f7', time: '5h ago', body: 'Week 2 complete! Lost 1.2kg while gaining strength. The nutrition plan with Indian food is a game changer 🙏', achievement: { icon: '⚖️', text: 'Week 2 Complete', sub: '-1.2kg | Strength up 8%' }, likes: 22, comments: 7 },
  { user: 'Arjun S.', initials: 'A', color: '#ff6b35', time: '1d ago', body: 'Visceral fat dropped from Level 10 to Level 8 in 4 weeks. My doctor is genuinely shocked. The program works if you follow it consistently.', achievement: null, likes: 31, comments: 12 },
];

export const LEADERBOARD = [
  { initials: 'A', name: 'Arjun S.', color: '#ff6b35', score: '2847', rank: 1 },
  { initials: 'R', name: 'Rahul M.', color: '#4ecdc4', score: '2341', rank: 2 },
  { initials: 'P', name: 'Priya K.', color: '#a855f7', score: '1956', rank: 3 },
  { initials: 'D', name: 'Deepak R.', color: '#e8ff47', score: '1623', rank: 4 },
  { initials: 'S', name: 'Sneha T.', color: '#ff4757', score: '1201', rank: 5 },
];

export const BADGES = [
  { icon: '🔥', label: '7-Day Streak' },
  { icon: '💪', label: 'First PR' },
  { icon: '🏃', label: 'Cardio King' },
  { icon: '⚖️', label: '5kg Lost' },
  { icon: '🎯', label: '100% Week' },
  { icon: '🌙', label: 'Early Bird' },
  { icon: '🏆', label: 'Month Done' },
  { icon: '⚡', label: 'Iron Soul' },
];

export const CLIENTS = [
  { initials: 'A', name: 'Arjun Shah', color: '#ff6b35', plan: 'Push/Pull/Legs · Week 3', status: 'active', adherence: 92 },
  { initials: 'R', name: 'Rahul Mehta', color: '#4ecdc4', plan: '5-Day Split · Week 1', status: 'active', adherence: 85 },
  { initials: 'P', name: 'Priya Kapoor', color: '#a855f7', plan: 'Fat Loss · Week 4', status: 'active', adherence: 78 },
  { initials: 'D', name: 'Deepak Rao', color: '#e8ff47', plan: 'Beginner · Week 2', status: 'needs-check', adherence: 45 },
  { initials: 'S', name: 'Sneha Tiwari', color: '#ff4757', plan: 'Recomp · Week 6', status: 'needs-check', adherence: 52 },
];

// ── SUPPLEMENTS ──────────────────────────────────────────────
export const SUPPLEMENTS = [
  { emoji: '💊', name: 'Morning Stack', desc: 'Vitamin D3 (4,000 IU) · Omega-3 (3g EPA+DHA) · Zinc 15mg' },
  { emoji: '⚗️', name: 'Creatine (anytime)', desc: 'Monohydrate 5g · Mix in water or shake · Non-negotiable' },
  { emoji: '😴', name: 'Before Bed', desc: 'Magnesium Glycinate 400mg · Improves sleep depth & recovery' },
];
