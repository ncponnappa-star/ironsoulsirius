// src/components/community/Community.tsx
import { useState } from 'react';
import { COMMUNITY_POSTS, LEADERBOARD, BADGES } from '@/data/programData';
import { useAppStore } from '@/store/appStore';
interface Props { showToast:(m:string)=>void; }
export function Community({ showToast }: Props) {
  const { state } = useAppStore();
  const [liked, setLiked] = useState<Set<number>>(new Set());
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-4 mb-5 flex gap-3 items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e8ff47] to-[#ff6b35] flex items-center justify-center font-syne font-extrabold text-black text-sm flex-shrink-0">{(state.userProfile.name||'A').charAt(0)}</div>
            <div className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white/30 cursor-pointer" onClick={()=>showToast('📝 Share your progress...')}>Share your workout or progress...</div>
            <button onClick={()=>showToast('🔥 Shared!')} className="bg-[#e8ff47] text-black font-bold px-4 py-2 rounded-xl text-sm">Post</button>
          </div>
          <div className="space-y-4">
            {COMMUNITY_POSTS.map((post,i)=>(
              <div key={i} className="bg-[#12121f] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/15 transition-colors">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-syne font-extrabold text-sm flex-shrink-0" style={{background:`${post.color}22`,color:post.color}}>{post.initials}</div>
                  <div><p className="text-sm font-semibold">{post.user}</p><p className="text-xs text-white/30">{post.time} · Iron Soul Member</p></div>
                  <span className="ml-auto bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold px-2 py-0.5 rounded-full">✓ Verified</span>
                </div>
                <p className="px-4 pb-3 text-sm text-white/60 leading-relaxed">{post.body}</p>
                {post.achievement&&<div className="mx-4 mb-3 flex items-center gap-3 p-3 bg-white/5 border border-white/[0.06] rounded-xl"><span className="text-2xl">{post.achievement.icon}</span><div><p className="text-sm font-semibold">{post.achievement.text}</p><p className="text-xs text-white/30 mt-0.5">{post.achievement.sub}</p></div></div>}
                <div className="px-4 pb-4 flex gap-4">
                  <button onClick={()=>setLiked(s=>{const n=new Set(s);n.has(i)?n.delete(i):n.add(i);return n;})} className={`flex items-center gap-1.5 text-sm transition-colors ${liked.has(i)?'text-red-400':'text-white/30 hover:text-white/60'}`}>{liked.has(i)?'❤️':'🤍'} {post.likes}</button>
                  <button className="flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60">💬 {post.comments}</button>
                  <button onClick={()=>showToast('↗️ Link copied!')} className="flex items-center gap-1.5 text-sm text-white/30 hover:text-white/60">↗️ Share</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 mb-4">
            <p className="font-syne font-bold text-lg mb-4">🏆 Leaderboard</p>
            <div className="space-y-1">
              {LEADERBOARD.map(u=>(
                <div key={u.rank} className="flex items-center gap-3 py-2 border-b border-white/[0.06] last:border-0">
                  <span className={`font-mono text-xs font-bold w-5 ${u.rank===1?'text-yellow-400':u.rank===2?'text-gray-300':u.rank===3?'text-amber-600':'text-white/30'}`}>#{u.rank}</span>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-syne flex-shrink-0" style={{background:`${u.color}22`,color:u.color}}>{u.initials}</div>
                  <span className="flex-1 text-sm font-semibold">{u.name}</span>
                  <span className="font-mono text-sm font-bold text-[#e8ff47]">{u.score}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 mb-4">
            <p className="font-syne font-bold text-lg mb-4">🎖️ Your Badges</p>
            <div className="grid grid-cols-4 gap-2">
              {BADGES.map(b=>(
                <div key={b.label} className="aspect-square bg-white/5 border border-white/[0.06] rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-white/20 transition-all">
                  <span className="text-xl">{b.icon}</span>
                  <span className="text-[8px] text-white/30 text-center font-semibold leading-tight px-1">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 text-center">
            <p className="font-syne font-bold text-lg mb-3">🔥 Your Streak</p>
            <p className="font-syne font-extrabold text-6xl text-[#e8ff47]">{state.streak}</p>
            <p className="text-sm text-white/30 mt-1">consecutive days</p>
          </div>
        </div>
      </div>
    </div>
  );
}
