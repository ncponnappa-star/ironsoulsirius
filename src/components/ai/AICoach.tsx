// src/components/ai/AICoach.tsx
import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
interface Msg { role: 'user'|'ai'; text: string; }
export function AICoach() {
  const { state, dispatch } = useAppStore();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  const send = async () => {
    const text = input.trim(); if (!text || loading) return;
    setInput(''); setMessages(m => [...m, { role:'user', text }]); setLoading(true);
    const p = state.userProfile;
    const system = `You are an elite AI fitness coach for Iron Soul Sirius. Profile: ${p.name}, ${p.age}yo, ${p.weight}kg, ${p.height}cm, BF ${p.bf}%, SMM ${p.smm}kg, Visceral Fat Level ${p.vf}. Goal: body recomp. Injuries: knee & shoulder. Program: 8-week, 6 days, full gym. Targets: 2600kcal, 218g protein. Sessions: ${state.sessions}. Streak: ${state.streak} days. Be direct, specific, reference their data. Use **bold** for key points.`;
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ model:'claude-sonnet-4-20250514', max_tokens:1000, messages:[{ role:'user', content:system+'\n\nUser: '+text }] })});
      const data = await res.json();
      setMessages(m => [...m, { role:'ai', text:data.content[0].text }]);
      dispatch({ type:'ADD_CHAT_MESSAGE', payload:{ role:'user', content:text } });
      dispatch({ type:'ADD_CHAT_MESSAGE', payload:{ role:'assistant', content:data.content[0].text } });
    } catch { setMessages(m => [...m, { role:'ai', text:"Sorry, I'm having trouble connecting. Please try again." }]); }
    setLoading(false);
  };
  const fmt = (t:string) => t.replace(/\*\*(.*?)\*\*/g,'<strong class="text-[#e8ff47]">$1</strong>').replace(/\n/g,'<br/>');
  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-16 text-white/30">
            <p className="text-4xl mb-4">🤖</p>
            <p className="font-syne font-extrabold text-xl text-white/50 mb-2">Your AI Coach</p>
            <p className="text-sm leading-relaxed max-w-sm mx-auto">Ask anything about your workout, nutrition, recovery, or progress. I know your full program and body data.</p>
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              {["What should I eat post-workout?","Why aren't I losing fat faster?","Modify my leg day for knee pain","How much should I increase my bench?"].map(q=>(
                <button key={q} onClick={()=>{ setInput(q); }} className="text-xs bg-white/5 border border-white/10 rounded-xl px-3 py-2 hover:border-white/20 transition-colors">{q}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m,i)=>(
          <div key={i} className={`flex gap-3 ${m.role==='user'?'flex-row-reverse':''} max-w-[80%] ${m.role==='user'?'ml-auto':''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-1 ${m.role==='ai'?'bg-[#e8ff47]/10 border border-[#e8ff47]/20':'bg-gradient-to-br from-[#e8ff47] to-[#ff6b35]'}`}>{m.role==='ai'?'🤖':(state.userProfile.name||'A').charAt(0)}</div>
            <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${m.role==='ai'?'bg-[#12121f] border border-white/[0.06] rounded-tl-sm':'bg-[#e8ff47]/10 border border-[#e8ff47]/15 rounded-tr-sm'}`} dangerouslySetInnerHTML={{__html:fmt(m.text)}}/>
          </div>
        ))}
        {loading&&<div className="flex gap-3 max-w-[80%]"><div className="w-8 h-8 rounded-full bg-[#e8ff47]/10 border border-[#e8ff47]/20 flex items-center justify-center flex-shrink-0 mt-1">🤖</div><div className="bg-[#12121f] border border-white/[0.06] rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5">{[0,0.2,0.4].map((d,i)=><div key={i} className="w-1.5 h-1.5 rounded-full bg-white/30 animate-pulse" style={{animationDelay:`${d}s`}}/>)}</div></div>}
        <div ref={bottomRef}/>
      </div>
      <div className="p-4 bg-[#12121f] border-t border-white/[0.06] flex gap-3 items-end">
        <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}}}
          placeholder="Ask your AI coach anything..." rows={1}
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none resize-none min-h-[44px] max-h-28 focus:border-[#e8ff47]/40 leading-relaxed"/>
        <button onClick={send} className="w-11 h-11 bg-[#e8ff47] rounded-xl flex items-center justify-center text-lg hover:opacity-90 transition-opacity flex-shrink-0">↑</button>
      </div>
    </div>
  );
}
