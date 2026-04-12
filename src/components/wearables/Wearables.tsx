// ============================================================
// WEARABLES
// src/components/wearables/Wearables.tsx
// ============================================================
import { useState } from 'react';

interface Props { showToast: (m: string) => void; }

interface Device {
  icon: string;
  name: string;
  desc: string;
  metrics: string[];
}

const DEVICES: Device[] = [
  { icon: '⌚', name: 'Apple Watch', desc: 'Heart rate, calories, workout detection, ECG', metrics: ['Heart Rate', 'Calories', 'VO2 Max', 'Sleep'] },
  { icon: '🟠', name: 'Garmin', desc: 'Advanced metrics, VO2 max, HRV, sleep tracking', metrics: ['HRV', 'VO2 Max', 'Training Load', 'Recovery'] },
  { icon: '⚫', name: 'Whoop', desc: 'HRV, recovery scores, strain tracking, sleep stages', metrics: ['HRV', 'Recovery Score', 'Strain', 'Sleep Quality'] },
  { icon: '🔵', name: 'Fitbit', desc: 'Steps, sleep stages, heart rate zones, SpO2', metrics: ['Steps', 'Sleep Stages', 'Heart Rate', 'SpO2'] },
  { icon: '🟡', name: 'Samsung Galaxy Watch', desc: 'Bioelectrical impedance analysis, blood oxygen', metrics: ['Body Composition', 'Blood Oxygen', 'Stress', 'Heart Rate'] },
];

const HEALTH_APPS: Device[] = [
  { icon: '❤️', name: 'Apple Health', desc: 'Sync all health data directly from your iPhone', metrics: ['All Health Data', 'Workouts', 'Nutrition', 'Sleep'] },
  { icon: '🟢', name: 'Google Fit', desc: 'Android health and activity data sync', metrics: ['Activity', 'Heart Rate', 'Weight', 'Workouts'] },
];

export function Wearables({ showToast }: Props) {
  const [connected, setConnected] = useState<Set<string>>(new Set());
  const [connecting, setConnecting] = useState<string | null>(null);

  const connect = (name: string) => {
    setConnecting(name);
    setTimeout(() => {
      setConnected(prev => new Set([...prev, name]));
      setConnecting(null);
      showToast(`⌚ ${name} connected successfully!`);
    }, 1800);
  };

  const DeviceCard = ({ device }: { device: Device }) => {
    const isConnected = connected.has(device.name);
    const isConnecting = connecting === device.name;
    return (
      <div className={`bg-[#12121f] border rounded-2xl p-5 transition-all ${isConnected ? 'border-green-500/20' : 'border-white/[0.06] hover:border-white/15'}`}>
        <div className="flex items-start gap-4">
          <span className="text-4xl flex-shrink-0">{device.icon}</span>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-3 mb-1">
              <p className="font-syne font-bold text-base">{device.name}</p>
              {isConnected ? (
                <span className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                  ✓ Connected
                </span>
              ) : (
                <button
                  onClick={() => connect(device.name)}
                  disabled={isConnecting}
                  className="bg-[#e8ff47] text-black text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {isConnecting ? 'Connecting...' : 'Connect'}
                </button>
              )}
            </div>
            <p className="text-sm text-white/40 mb-3">{device.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {device.metrics.map(m => (
                <span key={m} className={`text-xs px-2 py-0.5 rounded-md font-medium ${
                  isConnected ? 'bg-green-500/10 text-green-400 border border-green-500/15' : 'bg-white/5 text-white/30 border border-white/[0.06]'
                }`}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-syne font-extrabold text-2xl">Wearable Devices</h2>
        {connected.size > 0 && (
          <span className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full">
            {connected.size} connected
          </span>
        )}
      </div>

      {/* Connected banner */}
      {connected.size > 0 && (
        <div className="bg-green-500/5 border border-green-500/15 rounded-2xl p-4 mb-6 flex items-center gap-3">
          <span className="text-2xl">⚡</span>
          <div>
            <p className="text-sm font-semibold text-green-400">Data syncing actively</p>
            <p className="text-xs text-white/30 mt-0.5">Your metrics will appear in progress tracking after your next sync</p>
          </div>
        </div>
      )}

      <div className="space-y-3 mb-8">
        {DEVICES.map(d => <DeviceCard key={d.name} device={d} />)}
      </div>

      <h3 className="font-syne font-extrabold text-xl mb-4">Health Apps</h3>
      <div className="space-y-3 mb-8">
        {HEALTH_APPS.map(d => <DeviceCard key={d.name} device={d} />)}
      </div>

      {/* What syncs */}
      <div className="bg-[#12121f] border border-white/[0.06] rounded-2xl p-5">
        <p className="font-syne font-bold text-base mb-4">📊 What Gets Synced to Iron Soul</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: '❤️', label: 'Resting Heart Rate', desc: 'Correlates with recovery' },
            { icon: '📊', label: 'HRV Score', desc: 'Adjusts training intensity' },
            { icon: '😴', label: 'Sleep Quality', desc: 'Flags recovery issues' },
            { icon: '🔥', label: 'Active Calories', desc: 'Adjusts nutrition targets' },
            { icon: '💪', label: 'Workout Detection', desc: 'Auto-logs sessions' },
            { icon: '🧠', label: 'Stress Levels', desc: 'AI coach adapts advice' },
          ].map(item => (
            <div key={item.label} className="flex items-start gap-2.5 p-3 bg-white/[0.03] rounded-xl">
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              <div>
                <p className="text-xs font-semibold">{item.label}</p>
                <p className="text-xs text-white/30 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
