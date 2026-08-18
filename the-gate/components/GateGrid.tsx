"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { shuffledGates, type GateDef } from "@/lib/gates";
import { useFunnel } from "@/lib/funnel-store";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { GateSlab } from "./GateSlab";
import { TransitionOverlay } from "./TransitionOverlay";

const REACTION_TIMEOUT_MS = 9000;

export function GateGrid() {
  const router = useRouter();
  const { setGateChoice } = useFunnel();
  const reducedMotion = useReducedMotion();

  const [order, setOrder] = useState<GateDef[] | null>(null);
  const [reacted, setReacted] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [selected, setSelected] = useState<GateDef | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOrder(shuffledGates());
    timeoutRef.current = setTimeout(() => setShowFallback(true), REACTION_TIMEOUT_MS);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleReact = () => {
    if (reacted) return;
    setReacted(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleSelect = (gate: GateDef) => {
    if (selected) return;
    setGateChoice(gate.id);
    setSelected(gate);
  };

  const handleTransitionComplete = () => {
    router.push("/kalibrierung");
  };

  if (!order) {
    return <div className="grid h-[76vh] w-full max-w-3xl grid-cols-2 gap-1 px-4 md:h-[92vh]" aria-hidden="true" />;
  }

  return (
    <div className="flex w-full flex-col items-center">
      <div className="grid w-full max-w-3xl grid-cols-2 gap-1 px-4">
        {order.map((gate) => (
          <GateSlab
            key={gate.id}
            gate={gate}
            reducedMotion={reducedMotion}
            disabled={!!selected}
            onReact={handleReact}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {/* shared plinth — one neutral base carrying all four gates */}
      <div
        className="h-6 w-full max-w-3xl border-x border-b border-black/40 md:h-9"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #3a3b3e 0%, #232427 55%, #17181a 100%)",
        }}
        aria-hidden="true"
      />

      <div className="mt-10 h-6 text-center">
        {showFallback && !selected && (
          <button
            type="button"
            onClick={() => router.push("/kalibrierung")}
            className="font-mono text-xs uppercase tracking-widest2 text-paper/50 underline underline-offset-4 hover:text-paper"
          >
            Keine eindeutige Reaktion? Weiter zur Kalibrierung.
          </button>
        )}
      </div>

      <TransitionOverlay gate={selected} reducedMotion={reducedMotion} onComplete={handleTransitionComplete} />
    </div>
  );
}
