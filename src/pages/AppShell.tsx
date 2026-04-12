import { useState } from 'react';
import { AppProvider, useAppStore } from '@/store/appStore';
import { useTimer } from '@/hooks/useTimer';
import { Sidebar } from '@/components/layout/AppSidebar';
import { Topbar } from '@/components/layout/AppTopbar';
import { RestTimer } from '@/components/shared/RestTimer';
import { Toast } from '@/components/shared/AppToast';
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow';
import { GeneratingPlan } from '@/components/onboarding/GeneratingPlan';
import { Dashboard } from '@/components/dashboard/AppDashboard';
import { WorkoutLogger } from '@/components/logger/WorkoutLogger';
import { MyPlan } from '@/components/plan/MyPlan';
import { Nutrition } from '@/components/nutrition/Nutrition';
import { Progress } from '@/components/progress/Progress';
import { Community } from '@/components/community/Community';
import { AICoach } from '@/components/ai/AICoach';
import { ExerciseLibrary } from '@/components/videos/ExerciseLibrary';
import { Wearables } from '@/components/wearables/Wearables';
import { CoachDashboard } from '@/components/coach/CoachDashboard';
import { Settings } from '@/components/settings/Settings';

type Screen = 'onboard' | 'generating' | 'dashboard' | 'logger' | 'plan' |
  'nutrition' | 'progress' | 'community' | 'ai' | 'videos' | 'wearables' | 'coach' | 'settings';

function AppShellContent() {
  const { state } = useAppStore();
  const [screen, setScreen] = useState<Screen>(state.hasCompletedOnboarding ? 'dashboard' : 'onboard');
  const [toast, setToast] = useState('');
  const timer = useTimer(state.soundEnabled);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const navigate = (s: Screen) => setScreen(s);

  const isAppScreen = !['onboard', 'generating'].includes(screen);

  const screenTitles: Record<Screen, string> = {
    onboard: 'Get Started', generating: 'Building Your Plan',
    dashboard: 'Dashboard', logger: 'Workout Logger', plan: 'My Plan',
    nutrition: 'Nutrition', progress: 'Progress', community: 'Community',
    ai: 'AI Coach', videos: 'Exercise Library', wearables: 'Wearables',
    coach: 'Coach Dashboard', settings: 'Settings',
  };

  return (
    <div className="flex h-screen h-dvh bg-brand-bg text-[#f0f0f8] font-outfit overflow-hidden">
      <RestTimer timer={timer} />
      <Toast message={toast} />

      {isAppScreen && (
        <Sidebar screen={screen} onNavigate={navigate} />
      )}

      <div className="flex flex-col flex-1 overflow-hidden">
        {isAppScreen && (
          <Topbar
            title={screenTitles[screen]}
            streak={state.streak}
            onTimerClick={() => timer.open(90)}
            onAIClick={() => navigate('ai')}
          />
        )}

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {screen === 'onboard' && (
            <OnboardingFlow onGenerating={() => navigate('generating')} />
          )}
          {screen === 'generating' && (
            <GeneratingPlan onComplete={() => navigate('dashboard')} showToast={showToast} />
          )}
          {screen === 'dashboard' && (
            <Dashboard onNavigate={navigate} />
          )}
          {screen === 'logger' && (
            <WorkoutLogger
              onFinish={() => { showToast('🔥 Workout complete!'); navigate('dashboard'); }}
              onTimerOpen={timer.open}
              showToast={showToast}
            />
          )}
          {screen === 'plan' && (
            <MyPlan onStartWorkout={() => { navigate('logger'); }} />
          )}
          {screen === 'nutrition' && <Nutrition />}
          {screen === 'progress' && <Progress showToast={showToast} />}
          {screen === 'community' && <Community showToast={showToast} />}
          {screen === 'ai' && <AICoach />}
          {screen === 'videos' && <ExerciseLibrary showToast={showToast} />}
          {screen === 'wearables' && <Wearables showToast={showToast} />}
          {screen === 'coach' && <CoachDashboard showToast={showToast} />}
          {screen === 'settings' && <Settings onReset={() => navigate('onboard')} showToast={showToast} />}
        </main>
      </div>
    </div>
  );
}

export default function AppShell() {
  return (
    <AppProvider>
      <AppShellContent />
    </AppProvider>
  );
}
