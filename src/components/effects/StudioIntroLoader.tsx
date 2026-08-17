"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export function StudioIntroLoader({ onFinish }: { onFinish?: () => void } = {}) {
  const [active, setActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFinishIntro = () => {
    try {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("dss_intro_done", "true");
      }
    } catch (e) {}
    setActive(false);
    if (onFinish) {
      setTimeout(onFinish, 200);
    }
  };

  useEffect(() => {
    // Check if intro was already displayed in this session
    try {
      if (typeof window !== "undefined" && sessionStorage.getItem("dss_intro_done")) {
        setActive(false);
        return;
      }
    } catch (e) {}

    setActive(true);

    // Fail-safe dismissal after max 2.2 seconds
    const fallbackTimer = setTimeout(() => {
      handleFinishIntro();
    }, 2200);

    return () => clearTimeout(fallbackTimer);
  }, []);

  if (!active) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090909] overflow-hidden"
      >
        {/* Full-Screen Video Intro */}
        <video
          ref={videoRef}
          src="/videos/intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={handleFinishIntro}
          onError={handleFinishIntro}
          className="h-full w-full object-cover filter contrast-[1.05]"
        />

        {/* Skip Intro Button */}
        <button
          onClick={handleFinishIntro}
          className="absolute bottom-8 right-8 z-20 flex items-center space-x-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-2 text-xs font-mono uppercase tracking-widest text-zinc-300 backdrop-blur-md transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
        >
          <span>Skip Intro</span>
          <Sparkles className="h-3 w-3" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
