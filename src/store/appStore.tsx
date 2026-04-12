// ============================================================
// IRON SOUL SIRIUS — App State
// src/store/appStore.tsx
// ============================================================
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface UserProfile {
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: string;
  bf: number;
  smm: number;
  vf: number;
}

export interface ProgressEntry {
  date: string;
  weight?: number;
  bf?: number;
  smm?: number;
  vf?: number;
}

export interface SetLog {
  weight?: string;
  reps?: string;
  done?: boolean;
}

export interface AppState {
  hasCompletedOnboarding: boolean;
  userProfile: UserProfile;
  onboardData: Record<string, string | string[]>;
  plan: Record<string, unknown> | null;
  completedDays: Record<string, boolean>;
  setLogs: Record<string, SetLog>;
  sessions: number;
  streak: number;
  currentWorkoutDay: number;
  progress: {
    weight: number;
    bf: number;
    smm: number;
    vf: number;
    history: ProgressEntry[];
  };
  chatHistory: { role: string; content: string }[];
  soundEnabled: boolean;
}

type Action =
  | { type: 'COMPLETE_ONBOARDING'; payload: { profile: UserProfile; onboardData: Record<string, string | string[]> } }
  | { type: 'SET_PLAN'; payload: Record<string, unknown> }
  | { type: 'LOG_SET'; payload: { key: string; field: string; value: string } }
  | { type: 'CHECK_SET'; payload: { key: string; done: boolean } }
  | { type: 'FINISH_WORKOUT'; payload: { dayId: string; dayIndex: number } }
  | { type: 'SAVE_PROGRESS'; payload: Partial<AppState['progress']> & { entry?: ProgressEntry } }
  | { type: 'ADD_CHAT_MESSAGE'; payload: { role: string; content: string } }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'RESET' };

const initialState: AppState = {
  hasCompletedOnboarding: false,
  userProfile: { name: '', age: 0, weight: 0, height: 0, gender: 'male', bf: 0, smm: 0, vf: 0 },
  onboardData: {},
  plan: null,
  completedDays: {},
  setLogs: {},
  sessions: 0,
  streak: 0,
  currentWorkoutDay: 0,
  progress: { weight: 0, bf: 0, smm: 0, vf: 0, history: [] },
  chatHistory: [],
  soundEnabled: true,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        hasCompletedOnboarding: true,
        userProfile: action.payload.profile,
        onboardData: action.payload.onboardData,
        progress: {
          ...state.progress,
          weight: action.payload.profile.weight,
          bf: action.payload.profile.bf,
          smm: action.payload.profile.smm,
          vf: action.payload.profile.vf,
        },
      };
    case 'SET_PLAN':
      return { ...state, plan: action.payload };
    case 'LOG_SET': {
      const existing = state.setLogs[action.payload.key] || {};
      return {
        ...state,
        setLogs: {
          ...state.setLogs,
          [action.payload.key]: { ...existing, [action.payload.field]: action.payload.value },
        },
      };
    }
    case 'CHECK_SET': {
      const existing = state.setLogs[action.payload.key] || {};
      return {
        ...state,
        setLogs: {
          ...state.setLogs,
          [action.payload.key]: { ...existing, done: action.payload.done },
        },
      };
    }
    case 'FINISH_WORKOUT':
      return {
        ...state,
        completedDays: { ...state.completedDays, [`week1_${action.payload.dayId}`]: true },
        sessions: state.sessions + 1,
        streak: state.streak + 1,
        currentWorkoutDay: Math.min(action.payload.dayIndex + 1, 6),
      };
    case 'SAVE_PROGRESS': {
      const { entry, ...metrics } = action.payload;
      return {
        ...state,
        progress: {
          ...state.progress,
          ...metrics,
          history: entry ? [...state.progress.history, entry] : state.progress.history,
        },
      };
    }
    case 'ADD_CHAT_MESSAGE':
      return { ...state, chatHistory: [...state.chatHistory, action.payload] };
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };
    case 'RESET':
      return { ...initialState };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used within AppProvider');
  return ctx;
}
