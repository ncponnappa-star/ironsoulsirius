// src/components/layout/Sidebar.tsx
import { useState } from 'react';
import { useAppStore } from '@/store/appStore';

type Screen = string;
interface Props { screen: Screen; onNavigate: (s: Screen) => void; }

const NAV = [
  { section: 'Training', items: [
    { id: 'dashboard', icon: '⚡', label: 'Dashboard' },
    { id: 'logger', icon: '💪', label: 'Workout Logger' },
    { id: 'plan', icon: '📋', label: 'My Plan' },
    { id: 'videos', icon: '🎬', label: 'Exercise Library' },
  ]},
  { section: 'Health', items: [
    { id: 'nutrition', icon: '🥗', label: 'Nutrition' },
    { id: 'progress', icon: '📈', label: 'Progress' },
    { id: 'wearables', icon: '⌚', label: 'Wearables' },
  ]},
  { section: 'Community', items: [
    { id: 'community', icon: '🌐', label: 'Community', badge: '3' },
    { id: 'coach', icon: '👁', label: 'Coach View' },
    { id: 'ai', icon: '🤖', label: 'AI Coach' },
  ]},
  { section: 'Account', items: [
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ]},
];

export function Sidebar({ screen, onNavigate }: Props) {
  const { state } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const name = state.userProfile.name || 'Athlete';
  const initial = name.charAt(0).toUpperCase();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:relative inset-y-0 left-0 z-50 md:z-auto
        w-60 flex flex-col bg-[#12121f] border-r border-white/[0.06]
        transition-transform duration-300
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-white/[0.06]">
          <div className="w-9 h-9 bg-[#e8ff47] rounded-lg flex items-center justify-center text-lg flex-shrink-0">🔥</div>
          <div>
            <div className="font-syne font-extrabold text-[15px] tracking-wide leading-none">Iron Soul</div>
            <div className="text-[10px] text-white/30 font-medium tracking-widest uppercase mt-1">Sirius</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1">
          {NAV.map(group => (
            <div key={group.section}>
              <div className="text-[10px] font-semibold text-white/20 tracking-widest uppercase px-3 pt-4 pb-2">{group.section}</div>
              {group.items.map(item => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id as Screen); setMobileOpen(false); }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                    ${screen === item.id
                      ? 'bg-[#e8ff47]/15 text-[#e8ff47] border border-[#e8ff47]/15'
                      : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                    }
                  `}
                >
                  <span className="text-lg w-5 text-center flex-shrink-0">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-syne font-extrabold text-sm bg-gradient-to-br from-[#e8ff47] to-[#ff6b35] text-black flex-shrink-0">{initial}</div>
            <div>
              <div className="text-sm font-semibold leading-none">{name.split(' ')[0]}</div>
              <div className="text-xs text-white/30 mt-1">Pro Member</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
