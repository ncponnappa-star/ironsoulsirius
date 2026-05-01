// ============================================================
// IRON SOUL — App State
// src/store/appStore.tsx
// ============================================================

import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  ReactNode,
} from 'react';

// ─── Types ─────────────────────────────────────────────────────────────────

export type TrainingLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type Goal = 'LeanMuscle' | 'FatLoss' | 'Recomp';
export type Equipment = 'FullGym' | 'Dumbbells' | 'HomeGym';
export type DaysPerWeek = 3 | 4 | 5 | 6;
export type SessionMinutes = 45 | 60 | 75;
export type Effort = 'Easy' | 'Normal' | 'Hard';
export type Gender = 'male' | 'female' | 'other';

export interface OnboardingAnswers {
  name: string;
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  level: TrainingLevel;
  goal: Goal;
  daysPerWeek: DaysPerWeek;
  sessionMinutes: SessionMinutes;
  equipment: Equipment;
  weakAreas: string[];
}

export interface ProgressEntry {
  date: string;
  weightKg?: number;
  bodyFatPct?: number;
  smmKg?: number;
  visceralFat?: number;
}

export interface SetLog {
  weightKg?: number;
  reps?: number;
  effort?: Effort;
  done?: boolean;
}

export interface AppState {
  hasCompletedOnboarding: boolean;
  onboardData: Partial<OnboardingAnswers>;
  plan: Record<string, unknown> | null;
  currentWeek: number; // 1..6
  completedDays: Record<string, boolean>;
  setLogs: Record<string, SetLog>;
  sessions: number;
  streak: number;
  progress: {
    history: ProgressEntry[];
  };
  soundEnabled: boolean;
}

type Action =
  | { type: 'UPDATE_ONBOARDING'; payload: Partial<OnboardingAnswers> }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'SET_PLAN'; payload: Record<string, unknown> }
  | {
      type: 'LOG_SET';
      payload: {
        key: string;
        field: 'weightKg' | 'reps' | 'effort' | 'done';
        value: number | Effort | boolean | undefined;
      };
    }
  | { type: 'FINISH_WORKOUT'; payload: { dayId: string } }
  | { type: 'ADVANCE_WEEK' }
  | { type: 'ADD_PROGRESS'; payload: ProgressEntry }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'RESET' };

// ─── Initial state ────────────────────────────────────────────────────────

const initialState: AppState = {
  hasCompletedOnboarding: false,
  onboardData: {},
  plan: null,
  currentWeek: 1,
  completedDays: {},
  setLogs: {},
  sessions: 0,
  streak: 0,
  progress: { history: [] },
  soundEnabled: true,
};

// ─── Reducer ──────────────────────────────────────────────────────────────

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'UPDATE_ONBOARDING':
      return {
        ...state,
        onboardData: { ...state.onboardData, ...action.payload },
      };

    case 'COMPLETE_ONBOARDING':
      return { ...state, hasCompletedOnboarding: true };

    case 'SET_PLAN':
      return { ...state, plan: action.payload };

    case 'LOG_SET': {
      const existing = state.setLogs[action.payload.key] || {};
      return {
        ...state,
        setLogs: {
          ...state.setLogs,
          [action.payload.key]: {
            ...existing,
            [action.payload.field]: action.payload.value,
          },
        },
      };
    }

    case 'FINISH_WORKOUT': {
      const key = `week${state.currentWeek}_${action.payload.dayId}`;
      return {
        ...state,
        completedDays: { ...state.completedDays, [key]: true },
        sessions: state.sessions + 1,
        streak: state.streak + 1,
      };
    }

    case 'ADVANCE_WEEK':
      return {
        ...state,
        currentWeek: Math.min(state.currentWeek + 1, 6),
      };

    case 'ADD_PROGRESS':
      return {
        ...state,
        progress: {
          history: [...state.progress.history, action.payload],
        },
      };

    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };

    case 'RESET':
      clearStorage();
      return { ...initialState };

    default:
      return state;
  }
}

// ─── Persistence ──────────────────────────────────────────────────────────

const STORAGE_KEY = 'iss:state';
const STORAGE_VERSION = 1;

interface PersistedShape {
  v: number;
  state: AppState;
}

function loadFromStorage(): AppState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedShape;
    if (parsed.v !== STORAGE_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed.state;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function saveToStorage(state: AppState) {
  if (typeof window === 'undefined') return;
  try {
    const payload: PersistedShape = { v: STORAGE_VERSION, state };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export function clearStorage() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

// ─── Context + Provider ───────────────────────────────────────────────────

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

function init(): AppState {
  return loadFromStorage() ?? initialState;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    saveToStorage(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used within AppProvider');
  return ctx;
}