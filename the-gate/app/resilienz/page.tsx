"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalibrationSlider } from "@/components/CalibrationSlider";
import { Button } from "@/components/ui/button";
import { RESILIENCE_ITEMS, resilienceFromScore, scoreResilience } from "@/lib/resilience";
import { resolveArchetype } from "@/lib/archetypes";
import { useFunnel } from "@/lib/funnel-store";

export default function ResilienzPage() {
  const router = useRouter();
  const { state, ready, setResilienceValue, setArchetypeId } = useFunnel();
  const [index, setIndex] = useState(0);

  const item = RESILIENCE_ITEMS[index];
  const value = state.resilienceValues[item?.id ?? ""] ?? 0;
  const progress = ((index + 1) / RESILIENCE_ITEMS.length) * 100;

  if (!ready) return null;

  const goNext = () => {
    if (index < RESILIENCE_ITEMS.length - 1) {
      setIndex((i) => i + 1);
      return;
    }
    const score = scoreResilience(state.resilienceValues);
    const resilience = resilienceFromScore(score);
    const finalGate = state.finalGate ?? "a";
    const archetype = resolveArchetype(finalGate, resilience);
    setArchetypeId(archetype.id);
    router.push("/reveal");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 py-12">
      <div className="w-full max-w-xl">
        <p className="text-center font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
          Resilienz-Achse
        </p>
        <div className="mt-4 h-px w-full bg-paper/15">
          <div className="h-px bg-paper/70 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mt-16 flex flex-1 items-center justify-center">
        <CalibrationSlider
          prompt={item.prompt}
          leftLabel={item.leftLabel}
          rightLabel={item.rightLabel}
          value={value}
          onChange={(v) => setResilienceValue(item.id, v)}
        />
      </div>

      <div className="mt-16">
        <Button variant="primary" onClick={goNext}>
          {index < RESILIENCE_ITEMS.length - 1 ? "Weiter" : "Auswertung starten"}
        </Button>
      </div>
    </main>
  );
}
