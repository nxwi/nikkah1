"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

interface AudioContextType {
  isPlaying: boolean;
  toggleAudio: () => void;
  playChime: (freq?: number) => void;
  startAudio: () => void;
  stopAudio: () => void;
  audioSrc: string | null;
  setAudioSrc: (src: string) => void;
}

const AudioContextInstance = createContext<AudioContextType | null>(null);

const NOTES = [432, 528, 639, 741, 852];

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioSrc, setAudioSrc] = useState<string | null>("/audio/song.mp3");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);
  const wasPlayingBeforeHideRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const initAudioCtx = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== "undefined") {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AC) {
        audioCtxRef.current = new AC();
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume();
    }
  }, []);

  const playChime = useCallback(
    (freq?: number) => {
      initAudioCtx();
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      const f = freq || NOTES[Math.floor(Math.random() * NOTES.length)];
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.0);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 3.2);
      } catch {
        // audio context handling
      }
    },
    [initAudioCtx]
  );

  const startAudio = useCallback(() => {
    initAudioCtx();
    setIsPlaying(true);

    // Play background audio file
    if (bgAudioRef.current && audioSrc) {
      bgAudioRef.current.play().catch(() => {
        // Autoplay policy or error handling
      });
    }

    // Update status overlay
    const statusOverlay = document.getElementById("soundscape-status");
    if (statusOverlay) statusOverlay.classList.remove("opacity-0");
  }, [initAudioCtx, audioSrc]);

  const stopAudio = useCallback(() => {
    setIsPlaying(false);

    // Pause audio file
    if (bgAudioRef.current) {
      bgAudioRef.current.pause();
    }

    // Clear chime interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Suspend audio context
    if (audioCtxRef.current && audioCtxRef.current.state === "running") {
      audioCtxRef.current.suspend();
    }

    // Hide status overlay
    const statusOverlay = document.getElementById("soundscape-status");
    if (statusOverlay) statusOverlay.classList.add("opacity-0");
  }, []);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      wasPlayingBeforeHideRef.current = false;
      stopAudio();
    } else {
      startAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (isPlayingRef.current) {
          wasPlayingBeforeHideRef.current = true;
          stopAudio();
        }
      } else if (wasPlayingBeforeHideRef.current) {
        wasPlayingBeforeHideRef.current = false;
        startAudio();
      }
    };

    const handlePageHide = () => {
      if (isPlayingRef.current) {
        wasPlayingBeforeHideRef.current = true;
      }
      stopAudio();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("beforeunload", handlePageHide);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("beforeunload", handlePageHide);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, [startAudio, stopAudio]);

  return (
    <AudioContextInstance.Provider
      value={{
        isPlaying,
        toggleAudio,
        playChime,
        startAudio,
        stopAudio,
        audioSrc,
        setAudioSrc,
      }}
    >
      {/* HTML5 Audio Element for custom background music track */}
      {audioSrc && (
        <audio
          ref={bgAudioRef}
          src={audioSrc}
          loop
          preload="none"
        />
      )}
      {children}
    </AudioContextInstance.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContextInstance);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
