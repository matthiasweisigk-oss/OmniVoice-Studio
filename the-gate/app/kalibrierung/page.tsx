"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalibrationSlider } from "@/components/CalibrationSlider";
import { Button } from "@/components/ui/button";
import { CALIBRATION_ITEMS, needsReconciliation, scoreCalibration, scoresToGateHypothesis } from "@/lib/calibration";
import { gateIdFromAxes, getGate } from "@/lib/gates";
import { useFunnel } from "@/lib/funnel-store";

type Phase = "items" | "reconciliation";

export default function KalibrierungPage() {
  const router = useRouter();
  const { state, ready, setCalibrationValue, setFinalGate } = useFunnel();
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("items");

  const item = CALIBRATION_ITEMS[index];
  const value = state.calibrationValues[item?.id ?? ""] ?? 0;

  const chosenGate = useMemo(
    () => (state.gateChoice ? getGate(state.gateChoice) : null),
    [state.gateChoice]
  );

  if (!ready) return null;

  const goNext = () => {
    if (index < CALIBRATION_ITEMS.length - 1) {
      setIndex((i) => i + 1);
      return;
    }
    const scores = scoreCalibration(state.calibrationValues);
    if (chosenGate && needsReconciliation(scores, chosenGate)) {
      const hypothesis = scoresToGateHypothesis(scores);
      setFinalGate(gateIdFromAxes(hypothesis.fokus, hypothesis.handlung));
      setPhase("reconciliation");
    } else {
      router.push("/resilienz");
    }
  };

  const progress = ((index + 1) / CALIBRATION_ITEMS.length) * 100;

  if (phase === "reconciliation") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/50">Abgleich</p>
        <h1 className="mt-6 max-w-lg font-display text-3xl uppercase leading-tight tracking-wide md:text-4xl">
          Deine Reaktion und deine Antworten zeigen zwei Bilder
        </h1>
        <p className="mt-6 max-w-md text-balance leading-relaxed text-paper/70">
          Platzhaltertext. Das ist kein Fehler im Instrument — beide Signale fließen in die
          Messung ein. Die Kalibrierung übernimmt ab hier die Führung.
        </p>
        <div className="mt-10">
          <Button variant="primary" onClick={() => router.push("/resilienz")}>
            Weiter
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 py-12">
      <div className="w-full max-w-xl">
        <div className="h-px w-full bg-paper/15">
          <div className="h-px bg-paper/70 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest2 text-paper/40">
          {index + 1} / {CALIBRATION_ITEMS.length}
        </p>
      </div>

      <div className="mt-16 flex flex-1 items-center justify-center">
        <CalibrationSlider
          prompt={item.prompt}
          leftLabel={item.leftLabel}
          rightLabel={item.rightLabel}
          value={value}
          onChange={(v) => setCalibrationValue(item.id, v)}
        />
      </div>

      <div className="mt-16">
        <Button variant="primary" onClick={goNext}>
          {index < CALIBRATION_ITEMS.length - 1 ? "Weiter" : "Abschließen"}
        </Button>
      </div>
    </main>
  );
}
