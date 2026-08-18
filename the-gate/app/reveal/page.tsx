"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useFunnel } from "@/lib/funnel-store";
import { getGate } from "@/lib/gates";
import { materialStyle } from "@/lib/material";

export default function RevealPage() {
  const { state, ready } = useFunnel();

  if (!ready) return null;

  const gate = getGate(state.finalGate ?? "a");
  const style = materialStyle(gate);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <motion.div
        className="absolute inset-0"
        style={style}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.2, 0, 0.1, 1] }}
      />
      <div className="absolute inset-0 bg-ink/55" />
      <div className="scan-noise absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/60">
          Messung abgeschlossen
        </p>
        <h1 className="mt-6 max-w-lg font-display text-3xl uppercase leading-tight tracking-wide md:text-5xl">
          Ein Feld hat sich geschlossen
        </h1>
        <p className="mt-6 max-w-md text-balance leading-relaxed text-paper/75">
          Platzhaltertext. Fokus und Handlung sind kalibriert, die Resilienzachse ist gesetzt.
          Was jetzt sichtbar wird, hat einen Namen — noch einen Moment.
        </p>
        <div className="mt-4 flex gap-8 font-mono text-[10px] uppercase tracking-widest2 text-paper/40">
          <span>{gate.fokus}</span>
          <span>{gate.handlung}</span>
        </div>

        <div className="mt-12">
          <Link href={state.archetypeId ? `/archetyp/${state.archetypeId}` : "/archetyp/der-klare"}>
            <Button variant="primary">Archetyp ansehen</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
