// src/components/progress/Progress.tsx
import { useState } from 'react';
import { useAppStore } from '@/store/appStore';
interface Props { showToast: (m: string) => void; }
export function Progress({ showToast }: Props) {
  const { state, dispatch } = useAppStore();
  const [form, setForm] = useState({ weight:'', bf:'', smm:'', vf:'', waist:'', energy:'' });
  const p = state.progress;
  const START = { weight:101.4, bf:17.2, smm:48.6, vf:8 };
  const save = () => {
    const w = parseFloat(form.weight), bf = parseFloat(form.bf), smm = parseFloat(form.smm), vf = parseInt(form.vf);
    dispatch({ type:'SAVE_PROGRESS', payload:{ ...(w&&{weight:w}), ...(bf&&{bf}), ...(smm&&{smm}), ...(vf&&{vf}), ...(w&&{entry:{date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short'}),weight:w,bf,smm,vf}}) }});
    showToast('📊 Measurements saved!');
    setForm({ weight:'', bf:'', smm:'', vf:'', waist:'', energy:'' });
  };
  const stats = [
    {label:'Weight',val:p.weight,unit:'kg',start:START.weight,lower:true,c1:'#e8ff47',c2:'#ff6b35'},
    {label:'Body Fat',val:p.bf,unit:'%',start:START.bf,lower:true,c1:'#ff4757',c2:'#ff6b35'},
    {label:'Muscle (SMM)',val:p.smm,unit:'kg',start:START.smm,lower:false,c1:'#4ecdc4',c2:'#a855f7'},
    {label:'Visceral Fat',val:p.vf,unit:'',start:START.vf,lower:true,c1:'#ff6b35',c2:'#ff4757'},
  ];
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6"><h2 className="font-syne font-extrabold text-2xl">Progress Tracking</h2><span className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full">InBody Sync</span></div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map(s=>{
          const diff = s.val ? +(s.val - s.start).toFixed(1) : 0;
          const isGood = s.lower ? diff < 0 : diff > 0;
          return (
            <div key={s.label} className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{background:`linear-gradient(90deg,${s.c1},${s.c2})`}}/>
              <p className="text-xs text-white/30 uppercase tracking-wider font-semibold mb-2">{s.label}</p>
              <p className="font-syne font-extrabold text-3xl leading-none">{s.val||'—'}<span className="text-sm text-white/30 ml-1">{s.unit}</span></p>
              {diff !== 0 && <p className={`text-xs font-semibold font-mono mt-1.5 ${isGood?'text-green-400':'text-red-400'}`}>{diff>0?'+':''}{diff}{s.unit} from start</p>}
            </div>
          );
        })}
      </div>
      {/* Chart */}
      <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 mb-6">
        <p className="font-syne font-bold text-lg mb-4">Weight Trend</p>
        <div className="flex items-end gap-1 h-24 mb-2">
          {[{date:'Start',weight:101.4},...p.history].map((d,i)=>{
            const all=[101.4,...p.history.map(h=>h.weight||101.4)];
            const mx=Math.max(...all), mn=Math.min(...all)-1;
            const pct=((( d.weight||101.4)-mn)/(mx-mn+1))*100;
            return <div key={i} className="flex-1 rounded-t-sm relative group cursor-default" style={{height:`${pct}%`,background:'linear-gradient(180deg,#e8ff47,#ff6b35)',minHeight:'4px'}}><div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-[#1a1a2e] border border-white/20 rounded px-2 py-1 text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none">{d.weight||101.4}kg</div></div>;
          })}
        </div>
        <div className="flex gap-1">{[{date:'Start'},...p.history].map((d,i)=><div key={i} className="flex-1 text-center text-[9px] text-white/20 font-mono">{d.date}</div>)}</div>
      </div>
      <h3 className="font-syne font-extrabold text-xl mb-4">Update Measurements</h3>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
        {[{id:'weight',label:'Weight (kg)',ph:'e.g. 100.2'},{id:'bf',label:'Body Fat %',ph:'e.g. 16.8'},{id:'smm',label:'SMM (kg)',ph:'e.g. 48.9'},{id:'vf',label:'Visceral Fat Level',ph:'e.g. 7'},{id:'waist',label:'Waist (cm)',ph:'e.g. 93'},{id:'energy',label:'Energy Level (1-10)',ph:'e.g. 8'}].map(f=>(
          <div key={f.id}>
            <label className="text-xs font-semibold text-white/40 uppercase tracking-wider block mb-2">{f.label}</label>
            <input type="number" placeholder={f.ph} value={form[f.id as keyof typeof form]}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#e8ff47]/40"
              onChange={e=>setForm(p=>({...p,[f.id]:e.target.value}))}/>
          </div>
        ))}
      </div>
      <button onClick={save} className="w-full bg-[#e8ff47] text-black font-bold py-4 rounded-xl text-sm">💾 Save Measurements</button>
    </div>
  );
}
