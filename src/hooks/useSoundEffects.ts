import { useCallback, useRef } from 'react';

// Audio context for generating sounds
let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
};

export function useSoundEffects() {
  const lastPlayedRef = useRef<number>(0);
  const debounceMs = 100;

  const playTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.1) => {
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio not supported or blocked
    }
  }, []);

  const playReveal = useCallback(() => {
    const now = Date.now();
    if (now - lastPlayedRef.current < debounceMs) return;
    lastPlayedRef.current = now;

    // Magical chime sound - ascending tones
    playTone(523.25, 0.15, 'sine', 0.08); // C5
    setTimeout(() => playTone(659.25, 0.15, 'sine', 0.06), 50); // E5
    setTimeout(() => playTone(783.99, 0.2, 'sine', 0.05), 100); // G5
    setTimeout(() => playTone(1046.50, 0.3, 'triangle', 0.04), 150); // C6
  }, [playTone]);

  const playMystic = useCallback(() => {
    const now = Date.now();
    if (now - lastPlayedRef.current < debounceMs) return;
    lastPlayedRef.current = now;

    // Deep mystical tone
    playTone(130.81, 0.8, 'sine', 0.1); // C3
    playTone(196.00, 0.6, 'sine', 0.05); // G3
    setTimeout(() => playTone(261.63, 0.5, 'triangle', 0.04), 200); // C4
  }, [playTone]);

  const playSuccess = useCallback(() => {
    const now = Date.now();
    if (now - lastPlayedRef.current < debounceMs) return;
    lastPlayedRef.current = now;

    // Success fanfare
    playTone(523.25, 0.1, 'sine', 0.06);
    setTimeout(() => playTone(659.25, 0.1, 'sine', 0.06), 100);
    setTimeout(() => playTone(783.99, 0.15, 'sine', 0.06), 200);
    setTimeout(() => playTone(1046.50, 0.3, 'sine', 0.05), 300);
  }, [playTone]);

  const playClick = useCallback(() => {
    const now = Date.now();
    if (now - lastPlayedRef.current < debounceMs) return;
    lastPlayedRef.current = now;

    playTone(800, 0.05, 'sine', 0.03);
  }, [playTone]);

  const playNotification = useCallback(() => {
    const now = Date.now();
    if (now - lastPlayedRef.current < debounceMs) return;
    lastPlayedRef.current = now;

    // Gentle notification chime - two ascending notes
    playTone(587.33, 0.12, 'sine', 0.08); // D5
    setTimeout(() => playTone(880, 0.18, 'sine', 0.06), 80); // A5
  }, [playTone]);

  return {
    playReveal,
    playMystic,
    playSuccess,
    playClick,
    playNotification
  };
}
