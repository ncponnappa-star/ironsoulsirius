// ============================================================
// EXERCISE LIBRARY
// src/components/videos/ExerciseLibrary.tsx
// ============================================================
import { useState } from 'react';
import { EXERCISE_LIBRARY } from '@/data/programData';

interface Props { showToast: (m: string) => void; }

const FILTERS = ['all', 'push', 'pull', 'legs', 'core', 'mobility'];

export function ExerciseLibrary({ showToast }: Props) {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? EXERCISE_LIBRARY : EXERCISE_LIBRARY.filter(v => v.tag === filter);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-syne font-extrabold text-2xl">Exercise Library</h2>
        <span className="text-sm text-white/30">{EXERCISE_LIBRARY.length} exercises</span>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-bold capitalize whitespace-nowrap border transition-all font-mono ${
              filter === f
                ? 'bg-[#e8ff47]/15 border-[#e8ff47]/40 text-[#e8ff47]'
                : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
            }`}>
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Video grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(v => (
          <button key={v.title} onClick={() => showToast(`🎬 Playing: ${v.title}`)}
            className="bg-[#12121f] border border-white/[0.06] rounded-2xl overflow-hidden text-left hover:-translate-y-1 hover:border-white/15 transition-all group">
            {/* Thumbnail */}
            <div className="aspect-video bg-white/5 flex items-center justify-center relative">
              <span className="text-5xl">{v.emoji}</span>
              {/* Play overlay */}
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-[#e8ff47]/90 rounded-full flex items-center justify-center text-black text-lg">▶</div>
              </div>
              {/* Tag badge */}
              <div className="absolute top-2 left-2">
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                  v.tag === 'push' ? 'bg-red-500/20 text-red-400' :
                  v.tag === 'pull' ? 'bg-cyan-500/20 text-cyan-400' :
                  v.tag === 'legs' ? 'bg-purple-500/20 text-purple-400' :
                  v.tag === 'core' ? 'bg-orange-500/20 text-orange-400' :
                  'bg-white/10 text-white/40'
                }`}>{v.tag}</span>
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold mb-1">{v.title}</p>
              <p className="text-xs text-white/30">{v.muscle} · {v.duration}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Coming soon banner */}
      <div className="mt-8 bg-gradient-to-r from-purple-500/8 to-cyan-500/5 border border-purple-500/15 rounded-2xl p-5 text-center">
        <p className="text-2xl mb-2">🎬</p>
        <p className="font-syne font-bold text-lg mb-1">Full Video Library Coming Soon</p>
        <p className="text-sm text-white/40 leading-relaxed">HD demonstrations with form cues, breathing patterns, and injury-safe modifications for every exercise in your program.</p>
      </div>
    </div>
  );
}
