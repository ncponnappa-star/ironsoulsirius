// ============================================================
// COACH DASHBOARD
// src/components/coach/CoachDashboard.tsx
// ============================================================
import { useState } from 'react';
import { CLIENTS } from '@/data/programData';

interface Props { showToast: (m: string) => void; }

export function CoachDashboard({ showToast }: Props) {
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

  const stats = [
    { label: 'Active Clients', value: '8', change: '↑ 2 this month', pos: true, c1: '#e8ff47', c2: '#ff6b35' },
    { label: 'Avg Adherence', value: '84%', change: '↑ 6% vs last month', pos: true, c1: '#22c55e', c2: '#4ecdc4' },
    { label: 'Need Attention', value: '2', change: 'Missed 3+ sessions', pos: false, c1: '#ff4757', c2: '#ff6b35' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-syne font-extrabold text-2xl">Coach Dashboard</h2>
        <button
          onClick={() => showToast('📋 Invite link copied to clipboard!')}
          className="bg-[#e8ff47] text-black font-bold px-5 py-2.5 rounded-xl text-sm hover:opacity-90 transition-opacity"
        >
          + Invite Client
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg,${s.c1},${s.c2})` }} />
            <p className="text-xs text-white/30 uppercase tracking-wider font-semibold mb-2">{s.label}</p>
            <p className="font-syne font-extrabold text-3xl leading-none mb-1">{s.value}</p>
            <p className={`text-xs font-semibold font-mono ${s.pos ? 'text-green-400' : 'text-red-400'}`}>{s.change}</p>
          </div>
        ))}
      </div>

      {/* Client roster */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-syne font-extrabold text-xl">Client Roster</h3>
        <div className="flex gap-2">
          <span className="flex items-center gap-1.5 text-xs text-green-400"><span className="w-1.5 h-1.5 rounded-full bg-green-400" />On track</span>
          <span className="flex items-center gap-1.5 text-xs text-orange-400 ml-3"><span className="w-1.5 h-1.5 rounded-full bg-orange-400" />Needs check-in</span>
        </div>
      </div>

      <div className="space-y-3">
        {CLIENTS.map(client => (
          <div
            key={client.name}
            className={`bg-[#12121f] border rounded-2xl p-4 transition-all cursor-pointer ${
              selectedClient === client.name ? 'border-[#e8ff47]/25' : 'border-white/[0.06] hover:border-white/15'
            }`}
            onClick={() => setSelectedClient(selectedClient === client.name ? null : client.name)}
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center font-syne font-extrabold text-base flex-shrink-0"
                style={{ background: `${client.color}22`, color: client.color }}>
                {client.initials}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{client.name}</p>
                <p className="text-xs text-white/40 mt-0.5">{client.plan}</p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${client.status === 'active' ? 'bg-green-400' : 'bg-orange-400'}`} />
                  <span className={`text-xs font-semibold ${client.status === 'active' ? 'text-green-400' : 'text-orange-400'}`}>
                    {client.status === 'active' ? 'On track' : 'Needs check-in'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-mono font-bold text-xl ${client.adherence >= 70 ? 'text-green-400' : 'text-orange-400'}`}>
                  {client.adherence}%
                </p>
                <p className="text-xs text-white/30 mt-0.5">adherence</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${client.adherence}%`,
                  background: client.adherence >= 70
                    ? 'linear-gradient(90deg,#22c55e,#4ecdc4)'
                    : 'linear-gradient(90deg,#ff6b35,#ff4757)'
                }}
              />
            </div>

            {/* Expanded actions */}
            {selectedClient === client.name && (
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex gap-2">
                <button onClick={(e) => { e.stopPropagation(); showToast(`📊 Opening ${client.name}'s full profile...`); }}
                  className="flex-1 bg-white/5 border border-white/10 text-white/60 text-xs font-bold py-2.5 rounded-xl hover:bg-white/10 transition-colors">
                  View Profile
                </button>
                <button onClick={(e) => { e.stopPropagation(); showToast(`💬 Message sent to ${client.name}`); }}
                  className="flex-1 bg-white/5 border border-white/10 text-white/60 text-xs font-bold py-2.5 rounded-xl hover:bg-white/10 transition-colors">
                  Send Message
                </button>
                <button onClick={(e) => { e.stopPropagation(); showToast(`🤖 Generating new plan for ${client.name}...`); }}
                  className="flex-1 bg-[#e8ff47]/10 border border-[#e8ff47]/20 text-[#e8ff47] text-xs font-bold py-2.5 rounded-xl hover:bg-[#e8ff47]/20 transition-colors">
                  New Plan
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add client CTA */}
      <div className="mt-6 border-2 border-dashed border-white/10 rounded-2xl p-6 text-center hover:border-white/20 transition-colors cursor-pointer" onClick={() => showToast('📧 Invite link copied! Share with your client.')}>
        <p className="text-2xl mb-2">+</p>
        <p className="font-semibold text-white/50 text-sm">Add New Client</p>
        <p className="text-xs text-white/25 mt-1">Share an invite link · They fill onboarding · AI generates their plan</p>
      </div>
    </div>
  );
}
