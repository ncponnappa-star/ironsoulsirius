// ============================================================
// IRON SOUL — Rest Timer (inline, simple)
// src/components/workout/RestTimerInline.tsx
//
// Counts down rest period. Shows in a sticky bar at the bottom.
// User can skip with one tap.
// ============================================================

import { useEffect, useState } from 'react';

interface RestTimerInlineProps {
  seconds: number;
  onComplete: () => void;
  onSkip: () => void;
}

export default function RestTimerInline({
  seconds,
  onComplete,
  onSkip,
}: RestTimerInlineProps) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (remaining <= 0) {
      onComplete();
      return;
    }
    const id = setTimeout(() => setRemaining(remaining - 1), 1000);
    return () => clearTimeout(id);
  }, [remaining, onComplete]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const display = `${mins}:${secs.toString().padStart(2, '0')}`;
  const pct = ((seconds - remaining) / seconds) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#1C1C20] border-t border-[#27272A] z-50">
      {/* Progress bar at the very top */}
      <div className="h-1 bg-[#27272A]">
        <div
          className="h-full bg-[#B91C1C] transition-all duration-1000 ease-linear"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-[#71717A] uppercase tracking-wider">
            Rest
          </div>
          <div className="text-2xl font-bold tabular-nums">{display}</div>
        </div>

        <button
          onClick={onSkip}
          className="px-4 py-2 bg-[#27272A] hover:bg-[#3F3F46] text-[#F4F4F5] text-sm font-medium rounded-md transition-colors"
        >
          Skip
        </button>
      </div>
    </div>
  );
}