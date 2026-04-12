// ============================================================
// IRON SOUL SIRIUS — useTimer hook
// src/hooks/useTimer.ts
// ============================================================
import { useState, useRef, useCallback, useEffect } from 'react';

const CIRCUMFERENCE = 2 * Math.PI * 82;

let audioCtx: AudioContext | null = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  return audioCtx;
}

function playBeep(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.5, soundEnabled = true) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (e) { /* silent fail */ }
}

export function playStartSound(soundEnabled: boolean) {
  playBeep(440, 0.12, 'sine', 0.5, soundEnabled);
  setTimeout(() => playBeep(660, 0.18, 'sine', 0.5, soundEnabled), 150);
}
export function playFinishSound(soundEnabled: boolean) {
  playBeep(523, 0.15, 'sine', 0.5, soundEnabled);
  setTimeout(() => playBeep(659, 0.15, 'sine', 0.5, soundEnabled), 180);
  setTimeout(() => playBeep(784, 0.35, 'sine', 0.5, soundEnabled), 360);
}
export function playTickSound(soundEnabled: boolean) {
  playBeep(880, 0.08, 'square', 0.25, soundEnabled);
}

export function useTimer(soundEnabled: boolean) {
  const [total, setTotal] = useState(90);
  const [remaining, setRemaining] = useState(90);
  const [running, setRunning] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  const open = useCallback((seconds: number) => {
    clearTimer();
    setTotal(seconds);
    setRemaining(seconds);
    setRunning(false);
    setIsOpen(true);
  }, [clearTimer]);

  const close = useCallback(() => {
    clearTimer();
    setRunning(false);
    setIsOpen(false);
  }, [clearTimer]);

  const setPreset = useCallback((seconds: number) => {
    clearTimer();
    setTotal(seconds);
    setRemaining(seconds);
    setRunning(false);
  }, [clearTimer]);

  const toggle = useCallback(() => {
    if (running) {
      clearTimer();
      setRunning(false);
    } else {
      setRunning(true);
      playStartSound(soundEnabled);
      setRemaining(prev => {
        const start = prev <= 0 ? total : prev;
        if (prev <= 0) return total;
        return prev;
      });
    }
  }, [running, clearTimer, soundEnabled, total]);

  useEffect(() => {
    if (!running) { clearTimer(); return; }
    intervalRef.current = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearTimer();
          setRunning(false);
          playFinishSound(soundEnabled);
          if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
          return 0;
        }
        if (prev <= 10) playTickSound(soundEnabled);
        return prev - 1;
      });
    }, 1000);
    return clearTimer;
  }, [running, clearTimer, soundEnabled]);

  const strokeOffset = CIRCUMFERENCE * (1 - remaining / total);
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return { total, remaining, running, isOpen, open, close, setPreset, toggle, strokeOffset, circumference: CIRCUMFERENCE, formatTime };
}
