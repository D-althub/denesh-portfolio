"use client";

import React, { useEffect, useRef, useState } from "react";

/* Film-reel audio — synthesized live with the Web Audio API.
   No sample file, no CORS, no latency. The graph layers:

   1. Projector motor hum  — 55 Hz sine + 110 Hz saw, light tremolo
   2. 24 fps click track   — one short noise burst scheduled every 1/24 s
   3. Tape hiss            — low-level filtered noise

   All routed through a master gain so one toggle controls it.
   Honors prefers-reduced-motion by defaulting off. */

export function AudioToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{
    master: GainNode;
    hum1: OscillatorNode;
    hum2: OscillatorNode;
    hiss: AudioBufferSourceNode;
    tickTimer: number | null;
  } | null>(null);

  const start = async () => {
    const AC = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
    const ctx = ctxRef.current ?? new AC();
    ctxRef.current = ctx;
    if (ctx.state === "suspended") await ctx.resume();

    // Master gain — the global reel level
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    // Ramp up from silence
    master.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.5);

    // --- 1. Projector motor hum -----------------------------
    const humGain = ctx.createGain();
    humGain.gain.value = 0.35;
    humGain.connect(master);

    const hum1 = ctx.createOscillator();
    hum1.type = "sine";
    hum1.frequency.value = 55;
    const hum2 = ctx.createOscillator();
    hum2.type = "sawtooth";
    hum2.frequency.value = 110;

    const humShape = ctx.createGain();
    humShape.gain.value = 0.25;
    hum2.connect(humShape).connect(humGain);
    hum1.connect(humGain);

    // Subtle tremolo on the hum — motor wobble
    const trem = ctx.createOscillator();
    trem.frequency.value = 6;
    const tremGain = ctx.createGain();
    tremGain.gain.value = 0.05;
    trem.connect(tremGain);
    tremGain.connect(humGain.gain);
    trem.start();

    hum1.start();
    hum2.start();

    // --- 2. Tape hiss (filtered white noise) ----------------
    const noiseBufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, noiseBufferSize, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBufferSize; i++) {
      noiseData[i] = (Math.random() * 2 - 1) * 0.5;
    }
    const hiss = ctx.createBufferSource();
    hiss.buffer = noiseBuffer;
    hiss.loop = true;

    const hissFilter = ctx.createBiquadFilter();
    hissFilter.type = "bandpass";
    hissFilter.frequency.value = 4500;
    hissFilter.Q.value = 0.9;

    const hissGain = ctx.createGain();
    hissGain.gain.value = 0.08;

    hiss.connect(hissFilter).connect(hissGain).connect(master);
    hiss.start();

    // --- 3. 24 fps click track ------------------------------
    // Pre-build a short click sample: 10ms of filtered noise with decay
    const clickLen = Math.floor(ctx.sampleRate * 0.012);
    const clickBuffer = ctx.createBuffer(1, clickLen, ctx.sampleRate);
    const clickData = clickBuffer.getChannelData(0);
    for (let i = 0; i < clickLen; i++) {
      const decay = Math.pow(1 - i / clickLen, 3);
      clickData[i] = (Math.random() * 2 - 1) * decay;
    }

    const clickGain = ctx.createGain();
    clickGain.gain.value = 0.22;
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = "highpass";
    clickFilter.frequency.value = 1200;
    clickFilter.connect(clickGain).connect(master);

    // Schedule clicks ahead of time, keep a 0.3s look-ahead window
    const period = 1 / 24; // one tick per film frame
    let nextTick = ctx.currentTime + 0.15;
    const scheduleAhead = () => {
      const horizon = ctx.currentTime + 0.3;
      while (nextTick < horizon) {
        const src = ctx.createBufferSource();
        src.buffer = clickBuffer;
        src.connect(clickFilter);
        src.start(nextTick);
        nextTick += period;
      }
    };
    scheduleAhead();
    const tickTimer = window.setInterval(scheduleAhead, 120);

    nodesRef.current = { master, hum1, hum2, hiss, tickTimer };
  };

  const stop = () => {
    const nodes = nodesRef.current;
    const ctx = ctxRef.current;
    if (!nodes || !ctx) return;
    // Ramp down to silence then tear down
    nodes.master.gain.cancelScheduledValues(ctx.currentTime);
    nodes.master.gain.setValueAtTime(nodes.master.gain.value, ctx.currentTime);
    nodes.master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    window.setTimeout(() => {
      try {
        if (nodes.tickTimer) window.clearInterval(nodes.tickTimer);
        nodes.hum1.stop();
        nodes.hum2.stop();
        nodes.hiss.stop();
      } catch {}
      nodesRef.current = null;
    }, 350);
  };

  useEffect(() => () => stop(), []);

  const handleToggle = async () => {
    if (on) {
      stop();
      setOn(false);
    } else {
      await start();
      setOn(true);
    }
  };

  return (
    <button
      aria-label={on ? "Mute projector" : "Unmute projector"}
      onClick={handleToggle}
      className="fixed z-[70] bottom-4 right-4 sm:bottom-5 sm:right-56 glass-pill flex items-center gap-2.5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-silver hover:text-bone transition"
    >
      {/* Equalizer bars — animate when on */}
      <span className="flex items-end gap-[2px] h-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[2px] bg-current transition-all duration-200 ${on ? "animate-pulse-dot" : ""}`}
            style={{
              height: on ? `${6 + ((i * 3) % 5)}px` : "2px",
              animationDelay: `${i * 160}ms`,
            }}
          />
        ))}
      </span>
      <span>{on ? "Reel · On" : "Reel · Off"}</span>
    </button>
  );
}
