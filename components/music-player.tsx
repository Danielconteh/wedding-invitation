"use client";
import { pauseMusic, startMusic } from "@/lib/music";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const playingRef = useRef(false);
  const wantsPlayback = useRef(true);
  const activeRef = useRef(false);

  useEffect(() => {
    // Show the player after a brief delay
    const id = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    activeRef.current = true;

    const setPlaybackState = (isPlaying: boolean) => {
      playingRef.current = isPlaying;
      setPlaying(isPlaying);
    };

    const pageIsFocused = () => document.visibilityState === "visible" && document.hasFocus();

    const resumeWhenFocused = async () => {
      if (!activeRef.current || !wantsPlayback.current || !pageIsFocused()) return;
      try {
        const started = await startMusic();
        if (!activeRef.current) {
          if (started) await pauseMusic();
          return;
        }
        if (!pageIsFocused()) {
          if (started) await pauseMusic();
          setPlaybackState(false);
          return;
        }
        setPlaybackState(started);
      } catch (error) {
        console.error("Unable to start wedding music:", error);
      }
    };

    const pauseWhenUnfocused = () => {
      if (pageIsFocused() || !playingRef.current) return;
      void pauseMusic().catch(error => console.error("Unable to pause wedding music:", error));
      setPlaybackState(false);
    };

    const resumeOnInteraction = () => {
      void resumeWhenFocused();
    };

    const syncFocusPlayback = () => {
      if (pageIsFocused()) void resumeWhenFocused();
      else pauseWhenUnfocused();
    };

    document.addEventListener("visibilitychange", syncFocusPlayback);
    window.addEventListener("blur", pauseWhenUnfocused);
    window.addEventListener("focus", syncFocusPlayback);
    window.addEventListener("pageshow", syncFocusPlayback);
    window.addEventListener("pointerdown", resumeOnInteraction);
    window.addEventListener("keydown", resumeOnInteraction);
    void resumeWhenFocused();

    return () => {
      activeRef.current = false;
      document.removeEventListener("visibilitychange", syncFocusPlayback);
      window.removeEventListener("blur", pauseWhenUnfocused);
      window.removeEventListener("focus", syncFocusPlayback);
      window.removeEventListener("pageshow", syncFocusPlayback);
      window.removeEventListener("pointerdown", resumeOnInteraction);
      window.removeEventListener("keydown", resumeOnInteraction);
      if (playingRef.current) {
        void pauseMusic().catch(error => console.error("Unable to pause wedding music:", error));
        playingRef.current = false;
      }
    };
  }, []);

  const toggle = useCallback(async () => {
    if (playingRef.current) {
      wantsPlayback.current = false;
      try {
        await pauseMusic();
      } catch (error) {
        console.error("Unable to pause wedding music:", error);
      }
      playingRef.current = false;
      setPlaying(false);
    } else {
      wantsPlayback.current = true;
      if (document.visibilityState !== "visible" || !document.hasFocus()) {
        setPlaying(false);
        return;
      }
      try {
        const started = await startMusic();
        if (document.visibilityState !== "visible" || !document.hasFocus()) {
          if (started) await pauseMusic();
          setPlaying(false);
          return;
        }
        playingRef.current = started;
        setPlaying(started);
      } catch (error) {
        console.error("Unable to start wedding music:", error);
      }
    }
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: .9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-[max(1rem,calc((100vw-28rem)/2+1rem))] z-40"
    >
      <button
        onClick={toggle}
        className="flex items-center gap-2 rounded-full border border-[#c96b3c]/40 bg-[#352319]/90 px-4 py-2.5 shadow-lg backdrop-blur-md transition-all hover:bg-[#493024] hover:border-[#c96b3c]/60"
      >
        <span className="relative grid h-7 w-7 place-items-center">
          {playing ? (
            <motion.span className="flex h-5 items-end gap-[2px]">
              {[1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  animate={{ height: [4, 12 + i * 3, 4] }}
                  transition={{ duration: 0.6 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[3px] rounded-full bg-[#c96b3c]"
                />
              ))}
            </motion.span>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#c1a58f]" fill="currentColor" aria-hidden="true">
              <path d="M7 5h4v14H7zM15 5h4v14h-4z" />
            </svg>
          )}
        </span>
        <span className="sr-only">{playing ? "Pause music" : "Play music"}</span>
      </button>
    </motion.div>
  );
}