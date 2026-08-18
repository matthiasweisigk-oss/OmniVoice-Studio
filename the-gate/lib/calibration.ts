import type { Fokus, GateDef, Handlung } from "./gates";

export type Axis = "fokus" | "handlung";

export interface CalibrationItem {
  id: string;
  axis: Axis;
  prompt: string;
  leftLabel: string;
  rightLabel: string;
  /** value < 0 leans left pole, value > 0 leans right pole */
  leftPole: Fokus | Handlung;
  rightPole: Fokus | Handlung;
}

// Scale: -3 (fully left pole) .. 0 (neutral) .. +3 (fully right pole)
export const SCALE_MIN = -3;
export const SCALE_MAX = 3;

export const CALIBRATION_ITEMS: CalibrationItem[] = [
  {
    id: "c1",
    axis: "fokus",
    prompt: "Bei einer wichtigen Entscheidung vertraue ich zuerst …",
    leftLabel: "einer klaren Analyse der Fakten",
    rightLabel: "dem, was sich richtig anfühlt",
    leftPole: "rational",
    rightPole: "emotional",
  },
  {
    id: "c2",
    axis: "handlung",
    prompt: "Vor einem größeren Schritt …",
    leftLabel: "plane ich die Etappen im Voraus",
    rightLabel: "starte ich und passe unterwegs an",
    leftPole: "strategisch",
    rightPole: "dynamisch",
  },
  {
    id: "c3",
    axis: "fokus",
    prompt: "In einem Konflikt orientiere ich mich zuerst an …",
    leftLabel: "der sachlichen Faktenlage",
    rightLabel: "dem, was die Beteiligten fühlen",
    leftPole: "rational",
    rightPole: "emotional",
  },
  {
    id: "c4",
    axis: "handlung",
    prompt: "Meine Energie zeigt sich eher als …",
    leftLabel: "gleichmäßiger, langer Einsatz",
    rightLabel: "kurze, intensive Ausbrüche",
    leftPole: "strategisch",
    rightPole: "dynamisch",
  },
  {
    id: "c5",
    axis: "fokus",
    prompt: "Ich beschreibe mich selbst eher als …",
    leftLabel: "kühl und distanziert",
    rightLabel: "warm und involviert",
    leftPole: "rational",
    rightPole: "emotional",
  },
  {
    id: "c6",
    axis: "handlung",
    prompt: "Unter Zeitdruck …",
    leftLabel: "halte ich mich an den bestehenden Plan",
    rightLabel: "improvisiere ich eine neue Lösung",
    leftPole: "strategisch",
    rightPole: "dynamisch",
  },
  {
    id: "c7",
    axis: "fokus",
    prompt: "Andere beschreiben mich eher als …",
    leftLabel: "sachlich",
    rightLabel: "empfindsam",
    leftPole: "rational",
    rightPole: "emotional",
  },
  {
    id: "c8",
    axis: "handlung",
    prompt: "Neue Situationen gehe ich am liebsten an, indem ich …",
    leftLabel: "erst die Lage sondiere",
    rightLabel: "direkt hineingehe",
    leftPole: "strategisch",
    rightPole: "dynamisch",
  },
  {
    id: "c9",
    axis: "fokus",
    prompt: "Wenn ich eine Sache erkläre, betone ich eher …",
    leftLabel: "die Logik dahinter",
    rightLabel: "die Bedeutung dahinter",
    leftPole: "rational",
    rightPole: "emotional",
  },
];

export interface CalibrationScores {
  fokusAvg: number; // negative = rational, positive = emotional
  handlungAvg: number; // negative = strategisch, positive = dynamisch
}

export function scoreCalibration(values: Record<string, number>): CalibrationScores {
  const fokusItems = CALIBRATION_ITEMS.filter((i) => i.axis === "fokus");
  const handlungItems = CALIBRATION_ITEMS.filter((i) => i.axis === "handlung");
  const avg = (items: CalibrationItem[]) =>
    items.reduce((sum, i) => sum + (values[i.id] ?? 0), 0) / items.length;
  return { fokusAvg: avg(fokusItems), handlungAvg: avg(handlungItems) };
}

export function scoresToGateHypothesis(scores: CalibrationScores): { fokus: Fokus; handlung: Handlung } {
  return {
    fokus: scores.fokusAvg >= 0 ? "emotional" : "rational",
    handlung: scores.handlungAvg >= 0 ? "dynamisch" : "strategisch",
  };
}

/**
 * Placeholder reconciliation threshold — not final in the product spec.
 * A deviation beyond one scale point on the axis that disagrees with the
 * chosen gate is enough to surface the reconciliation moment.
 */
const RECONCILIATION_THRESHOLD = 1;

export function needsReconciliation(scores: CalibrationScores, chosenGate: GateDef): boolean {
  const hypothesis = scoresToGateHypothesis(scores);
  const fokusMismatch = hypothesis.fokus !== chosenGate.fokus && Math.abs(scores.fokusAvg) > RECONCILIATION_THRESHOLD;
  const handlungMismatch =
    hypothesis.handlung !== chosenGate.handlung && Math.abs(scores.handlungAvg) > RECONCILIATION_THRESHOLD;
  return fokusMismatch || handlungMismatch;
}
