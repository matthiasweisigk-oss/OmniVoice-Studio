"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { GateDef } from "@/lib/gates";

interface TransitionOverlayProps {
  gate: GateDef | null;
  reducedMotion: boolean;
  onComplete: () => void;
}

const STREAKS = [0, 1, 2, 3, 4, 5, 6, 7];

export function TransitionOverlay({ gate, reducedMotion, onComplete }: TransitionOverlayProps) {
  return (
    <AnimatePresence>
      {gate && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-ink"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.18 : 0.25 }}
        >
          {reducedMotion ? (
            <motion.div
              className="absolute inset-0"
              style={{ backgroundColor: gate.swatchDark }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22, delay: 0.05 }}
              onAnimationComplete={onComplete}
            />
          ) : (
            <>
              {STREAKS.map((i) => {
                const angle = (360 / STREAKS.length) * i;
                return (
                  <motion.span
                    key={i}
                    className="absolute h-px w-[2px] origin-center"
                    style={{
                      background: gate.swatch,
                      rotate: `${angle}deg`,
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: [0, 60, 140], opacity: [0, 1, 0] }}
                    transition={{ duration: 0.85, delay: 0.05 + (i % 3) * 0.03, ease: [0.2, 0, 0.1, 1] }}
                  />
                );
              })}
              <motion.div
                className="absolute rounded-full"
                style={{ backgroundColor: gate.swatchDark }}
                initial={{ width: 4, height: 4, opacity: 0.6 }}
                animate={{ width: "260vmax", height: "260vmax", opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.3, 0, 0.15, 1] }}
                onAnimationComplete={onComplete}
              />
              <motion.div
                aria-hidden="true"
                className="scan-noise absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
