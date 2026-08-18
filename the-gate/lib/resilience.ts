import type { Resilience } from "./archetypes";

export interface ResilienceItem {
  id: string;
  prompt: string;
  leftLabel: string;
  rightLabel: string;
}

// Scale: -3 (Sovereign pole) .. 0 .. +3 (Reflektiert pole)
export const RESILIENCE_ITEMS: ResilienceItem[] = [
  {
    id: "r1",
    prompt: "Nach einem Rückschlag …",
    leftLabel: "bewege ich mich zügig weiter",
    rightLabel: "nehme ich mir Zeit, ihn zu verstehen",
  },
  {
    id: "r2",
    prompt: "Meine Belastbarkeit zeigt sich als …",
    leftLabel: "unmittelbare Stabilität",
    rightLabel: "verarbeitete Ruhe",
  },
  {
    id: "r3",
    prompt: "Unter Druck vertraue ich …",
    leftLabel: "meiner unmittelbaren Reaktion",
    rightLabel: "meiner durchdachten Antwort",
  },
  {
    id: "r4",
    prompt: "Kritik begegne ich, indem ich …",
    leftLabel: "meinen Standpunkt sofort vertrete",
    rightLabel: "sie erst einordne, bevor ich antworte",
  },
  {
    id: "r5",
    prompt: "Meine Stärke unter Belastung ist eher …",
    leftLabel: "spontane Robustheit",
    rightLabel: "verarbeitete Tiefe",
  },
];

export function scoreResilience(values: Record<string, number>): number {
  return RESILIENCE_ITEMS.reduce((sum, i) => sum + (values[i.id] ?? 0), 0) / RESILIENCE_ITEMS.length;
}

export function resilienceFromScore(score: number): Resilience {
  return score >= 0 ? "reflektiert" : "sovereign";
}
