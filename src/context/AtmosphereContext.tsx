"use client";

import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";

interface AtmosphereContextType {
  isMidnight: boolean;
  toggleAtmosphere: () => void;
  isSoundPlaying: boolean;
  toggleSound: () => void;
}

const AtmosphereContext = createContext<AtmosphereContextType | undefined>(
  undefined
);

export function AtmosphereProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMidnight, setIsMidnight] = useState(true);
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const toggleAtmosphere = () => {
    const html = document.documentElement;
    if (isMidnight) {
      html.classList.remove("midnight");
    } else {
      html.classList.add("midnight");
    }
    setIsMidnight((prev) => !prev);
  };

  // Synthétiseur doux de vagues océaniques (Web Audio API)
  const toggleSound = () => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Génération de bruit brun (son profond et doux)
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.5;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      // Filtre passe-bas pour adoucir comme le ressac des vagues
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 340;

      // Oscillation lente (flux et reflux toutes les ~9 secondes)
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.11;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0;
      masterGainRef.current = masterGain;

      noise.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      noise.start();
      lfo.start();
    }

    const ctx = audioCtxRef.current;
    const gain = masterGainRef.current;
    if (!ctx || !gain) return;

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);

    if (isSoundPlaying) {
      gain.gain.linearRampToValueAtTime(0, now + 0.8);
      setIsSoundPlaying(false);
    } else {
      gain.gain.linearRampToValueAtTime(0.18, now + 1.2);
      setIsSoundPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <AtmosphereContext.Provider
      value={{ isMidnight, toggleAtmosphere, isSoundPlaying, toggleSound }}
    >
      {children}
    </AtmosphereContext.Provider>
  );
}

export function useAtmosphere() {
  const context = useContext(AtmosphereContext);
  if (!context) {
    throw new Error(
      "useAtmosphere doit être utilisé à l'intérieur de AtmosphereProvider"
    );
  }
  return context;
}