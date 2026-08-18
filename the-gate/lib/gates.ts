export type Fokus = "rational" | "emotional";
export type Handlung = "strategisch" | "dynamisch";
export type GateId = "a" | "b" | "c" | "d";

export interface GateDef {
  id: GateId;
  // Internal working name only — must never be rendered in UI copy or visible strings.
  codename: "Kammer" | "Kanal" | "Nest" | "Strom";
  fokus: Fokus;
  handlung: Handlung;
  materialLabel: string;
  colorLabel: string;
  swatch: string;
  swatchDark: string;
  /** framer-motion transition timing for this gate's idle kinetic loop */
  kinetics: {
    duration: number;
    ease: number[] | "linear";
    amplitude: number;
    jitter: number;
  };
}

export const GATES: GateDef[] = [
  {
    id: "a",
    codename: "Kammer",
    fokus: "rational",
    handlung: "strategisch",
    materialLabel: "horizontale Stahllamellen",
    colorLabel: "Silber",
    swatch: "#B9C0C6",
    swatchDark: "#7C848B",
    kinetics: { duration: 6.5, ease: [0.4, 0, 0.2, 1], amplitude: 3, jitter: 0 },
  },
  {
    id: "b",
    codename: "Kanal",
    fokus: "rational",
    handlung: "dynamisch",
    materialLabel: "facettiertes brüniertes Metall",
    colorLabel: "Indigo",
    swatch: "#3B3FA0",
    swatchDark: "#1F2263",
    kinetics: { duration: 2.6, ease: [0.6, 0, 0.35, 1.15], amplitude: 6, jitter: 1.4 },
  },
  {
    id: "c",
    codename: "Nest",
    fokus: "emotional",
    handlung: "strategisch",
    materialLabel: "geölte Eiche",
    colorLabel: "Gold",
    swatch: "#B8862F",
    swatchDark: "#6E4E18",
    kinetics: { duration: 7, ease: [0.4, 0, 0.2, 1], amplitude: 2.5, jitter: 0 },
  },
  {
    id: "d",
    codename: "Strom",
    fokus: "emotional",
    handlung: "dynamisch",
    materialLabel: "handgehämmerte Bronze",
    colorLabel: "Kupfer",
    swatch: "#B05A2C",
    swatchDark: "#6B3417",
    kinetics: { duration: 2.2, ease: [0.65, 0, 0.3, 1.3], amplitude: 7, jitter: 2 },
  },
];

export function gateIdFromAxes(fokus: Fokus, handlung: Handlung): GateId {
  const match = GATES.find((g) => g.fokus === fokus && g.handlung === handlung);
  if (!match) throw new Error(`No gate for ${fokus}/${handlung}`);
  return match.id;
}

export function getGate(id: GateId): GateDef {
  const gate = GATES.find((g) => g.id === id);
  if (!gate) throw new Error(`Unknown gate id: ${id}`);
  return gate;
}

/** Fisher-Yates shuffle — used to randomize grid position per session/page-load. */
export function shuffledGates(seed: () => number = Math.random): GateDef[] {
  const arr = [...GATES];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(seed() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
