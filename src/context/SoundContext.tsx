import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';
import type { SoundEvent } from '../utils/soundEngine';

interface SoundContextValue {
  soundEnabled: boolean;
  volume: number;
  toggleSound: () => void;
  setVolume: (v: number) => void;
  playSound: (event: SoundEvent) => void;
}

const SoundContext = createContext<SoundContextValue | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('kunals_travel_sound_enabled');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('kunals_travel_sound_volume');
      const parsed = saved ? Number(saved) : 0.45;
      return Number.isFinite(parsed) ? Math.max(0, Math.min(1, parsed)) : 0.45;
    } catch {
      return 0.45;
    }
  });

  // Unlock audio cleanly on first user gesture (never autoplays without interaction)
  useEffect(() => {
    const unlock = () => {
      soundEngine.unlock();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('kunals_travel_sound_enabled', String(soundEnabled));
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem('kunals_travel_sound_volume', String(volume));
    } catch {
      // ignore
    }
  }, [volume]);

  const toggleSound = useCallback(() => {
    soundEngine.unlock();
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.play('click', true, volume);
      }
      return next;
    });
  }, [volume]);

  const setVolume = useCallback((v: number) => {
    soundEngine.unlock();
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
  }, []);

  const playSound = useCallback(
    (event: SoundEvent) => {
      soundEngine.play(event, soundEnabled, volume);
    },
    [soundEnabled, volume]
  );

  return (
    <SoundContext.Provider
      value={{ soundEnabled, volume, toggleSound, setVolume, playSound }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = (): SoundContextValue => {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used inside SoundProvider');
  return ctx;
};
