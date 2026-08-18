"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { GateDef } from "@/lib/gates";
import { materialStyle } from "@/lib/material";
import { cn } from "@/lib/utils";

interface GateSlabProps {
  gate: GateDef;
  reducedMotion: boolean;
  disabled: boolean;
  onReact: () => void;
  onSelect: (gate: GateDef) => void;
}

export function GateSlab({ gate, reducedMotion, disabled, onReact, onSelect }: GateSlabProps) {
  const [hovered, setHovered] = useState(false);
  const style = useMemo(() => materialStyle(gate), [gate]);
  const isStrategic = gate.handlung === "strategisch";

  const idleAnimation = reducedMotion
    ? undefined
    : isStrategic
      ? { opacity: [1, 0.92, 1], scale: [1, 1.004, 1] }
      : { opacity: [1, 0.86, 0.97, 0.9, 1], x: [0, -1.4, 1.1, -0.6, 0], y: [0, 0.8, -1, 0.4, 0] };

  const idleTransition = reducedMotion
    ? undefined
    : isStrategic
      ? { duration: gate.kinetics.duration, repeat: Infinity, ease: gate.kinetics.ease as number[] }
      : {
          duration: gate.kinetics.duration,
          repeat: Infinity,
          ease: gate.kinetics.ease as number[],
          times: [0, 0.18, 0.4, 0.72, 1],
        };

  return (
    <motion.button
      type="button"
      disabled={disabled}
      aria-label={`Tor ${gate.colorLabel.toLowerCase()}`}
      className={cn(
        "group relative h-[38vh] min-h-[220px] w-full overflow-hidden rounded-t-[3rem] border border-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-paper disabled:cursor-not-allowed",
        "md:h-[46vh]"
      )}
      style={style}
      animate={idleAnimation}
      transition={idleTransition}
      onMouseEnter={() => {
        setHovered(true);
        onReact();
      }}
      onFocus={() => {
        setHovered(true);
        onReact();
      }}
      onMouseLeave={() => setHovered(false)}
      onBlur={() => setHovered(false)}
      onClick={() => onSelect(gate)}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
    >
      {/* hard-edged directional spotlight, not a diffuse glow */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-150",
          hovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          background:
            "linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.32) 40%, rgba(255,255,255,0.32) 47%, transparent 49%)",
        }}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 border-2 border-paper/0 transition-colors duration-150",
          hovered && "border-paper/70"
        )}
      />
      <span className="scan-noise pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest2 text-paper/0 transition-colors duration-150 group-hover:text-paper/80">
        {gate.colorLabel}
      </span>
    </motion.button>
  );
}
