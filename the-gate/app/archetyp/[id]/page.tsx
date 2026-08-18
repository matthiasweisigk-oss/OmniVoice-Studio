"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { getArchetype } from "@/lib/archetypes";
import { getGate } from "@/lib/gates";
import { materialStyle } from "@/lib/material";
import { Button } from "@/components/ui/button";

export default function ArchetypPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const archetype = getArchetype(id);
  if (!archetype) notFound();

  const gate = getGate(archetype.gate);
  const style = materialStyle(gate);

  return (
    <main className="flex min-h-screen flex-col">
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0" style={style} />
        <div className="absolute inset-0 bg-ink/70" />

        <motion.div
          className="relative z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0, 0.1, 1] }}
        >
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/60">
            Dein Archetyp
          </p>
          <h1 className="mt-6 max-w-xl font-display text-5xl uppercase leading-[0.95] tracking-wide md:text-7xl">
            {archetype.name}
          </h1>
          {archetype.nameOpen && (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest2 text-paper/40">
              Naming noch nicht final
            </p>
          )}
          <p className="mt-8 max-w-lg text-balance text-lg leading-relaxed text-paper/85 md:text-xl">
            {archetype.tagline}
          </p>

          <div className="mt-14 flex flex-wrap justify-center gap-3">
            {archetype.traits.map((trait) => (
              <span
                key={trait}
                className="border border-paper/25 px-4 py-2 font-mono text-[10px] uppercase tracking-widest2 text-paper/70"
              >
                {trait}
              </span>
            ))}
          </div>

          <p className="mt-16 font-mono text-[10px] uppercase tracking-widest2 text-paper/30">
            Weiter scrollen
          </p>
        </motion.div>
      </section>

      <section className="flex flex-col items-center gap-10 bg-ink px-6 py-24 text-center">
        <p className="max-w-2xl text-balance leading-relaxed text-paper/75">
          {archetype.description}
        </p>

        <div className="grid w-full max-w-2xl gap-4 border-t border-paper/10 pt-10 text-left md:grid-cols-3">
          <Link href="/wissenschaft" className="group">
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/40 group-hover:text-paper">
              Hintergrund
            </p>
            <p className="mt-2 text-sm text-paper/70">Wie The Gate misst</p>
          </Link>
          <Link href="/studio" className="group">
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/40 group-hover:text-paper">
              Herkunft
            </p>
            <p className="mt-2 text-sm text-paper/70">33Buddhas Studio</p>
          </Link>
          <Link href="/pricing" className="group">
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/40 group-hover:text-paper">
              Vertiefung
            </p>
            <p className="mt-2 text-sm text-paper/70">Vollständiges Profil freischalten</p>
          </Link>
        </div>

        <Link href="/pricing">
          <Button variant="outline">Vollständiges Profil ansehen</Button>
        </Link>
      </section>
    </main>
  );
}
