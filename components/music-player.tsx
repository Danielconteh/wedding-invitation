"use client";
import { pauseMusic, startMusic } from "@/lib/music";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show the player after a brief delay
    const id = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    let active = true;
    const resumeOnInteraction = () => {
      void startMusic().then(started => {
        if (!active || !started) return;
        setPlaying(true);
        window.removeEventListener("pointerdown", resumeOnInteraction);
        window.removeEventListener("keydown", resumeOnInteraction);
      }).catch(error => console.error("Unable to start wedding music:", error));
    };

    void startMusic().then(started => {
      if (!active) return;
      setPlaying(started);
      if (!started) {
        window.addEventListener("pointerdown", resumeOnInteraction);
        window.addEventListener("keydown", resumeOnInteraction);
      }
    }).catch(error => console.error("Unable to start wedding music:", error));

    return () => {
      active = false;
      window.removeEventListener("pointerdown", resumeOnInteraction);
      window.removeEventListener("keydown", resumeOnInteraction);
    };
  }, []);

  async function toggle() {
    if (playing) {
      await pauseMusic();
      setPlaying(false);
    } else {
      setPlaying(await startMusic());
    }
  }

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
            // Sound waves icon
            <motion.span className="flex items-end gap-[2px] h-5" animate={{ opacity: 1 }}>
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
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#c1a58f]" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18V5l12-2v13" /><circle cx={6} cy={18} r={3} /><circle cx={18} cy={16} r={3} />
            </svg>
          )}
        </span>
        <span className="sr-only">{playing ? "Pause music" : "Play music"}</span>
      </button>
    </motion.div>
  );
}