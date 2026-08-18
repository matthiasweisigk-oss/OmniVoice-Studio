import type { GateId } from "./gates";

export type Resilience = "sovereign" | "reflektiert";

export interface Archetype {
  id: string;
  gate: GateId;
  resilience: Resilience;
  name: string;
  /** Set when the naming decision is still open — rendered as a visible caveat. */
  nameOpen?: boolean;
  tagline: string;
  description: string;
  traits: string[];
}

export const ARCHETYPES: Archetype[] = [
  {
    id: "der-klare",
    gate: "a",
    resilience: "sovereign",
    name: "Der Klare",
    nameOpen: true,
    tagline: "Struktur ist keine Einschränkung. Sie ist der Rahmen, in dem du am schärfsten denkst.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Klare bewegt sich durch Systeme, nicht durch Stimmungen. Entscheidungen entstehen aus Abgleich, nicht aus Impuls — und genau darin liegt seine Verlässlichkeit.",
    traits: ["Systemdenken", "Ruhige Präzision", "Abstand vor Reaktion"],
  },
  {
    id: "der-feste",
    gate: "a",
    resilience: "reflektiert",
    name: "Der Feste",
    tagline: "Was einmal geprüft ist, wird nicht bei jedem Windstoß neu verhandelt.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Feste hält Kurs, weil er ihn verstanden hat — nicht weil er sich weigert, ihn zu hinterfragen. Reflexion geschieht vor der Entscheidung, nicht während sie steht.",
    traits: ["Stabile Urteile", "Geprüfte Überzeugung", "Ruhe unter Druck"],
  },
  {
    id: "der-direkte",
    gate: "b",
    resilience: "sovereign",
    name: "Der Direkte",
    tagline: "Der kürzeste Weg zwischen zwei Punkten ist selten der bequemste. Er nimmt ihn trotzdem.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Direkte handelt, sobald die Richtung klar ist. Tempo ist für ihn kein Risiko, sondern die logische Konsequenz einer bereits getroffenen Entscheidung.",
    traits: ["Entschlossenheit", "Tempo mit Zielrichtung", "Klare Ansagen"],
  },
  {
    id: "der-wendige",
    gate: "b",
    resilience: "reflektiert",
    name: "Der Wendige",
    tagline: "Der Kurs steht — der Weg dahin passt sich an, was gerade wirklich vor ihm liegt.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Wendige revidiert die Taktik ohne das Ziel zu verlieren. Was von außen wie Richtungswechsel aussieht, ist von innen konsequente Anpassung.",
    traits: ["Anpassungsfähigkeit", "Schnelle Neubewertung", "Zielgebundene Flexibilität"],
  },
  {
    id: "der-tiefe",
    gate: "c",
    resilience: "sovereign",
    name: "Der Tiefe",
    tagline: "Manche Antworten liegen nicht an der Oberfläche. Er geht so lange, bis er sie findet.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Tiefe misst Entscheidungen an dem, was sie langfristig bedeuten — für ihn und für die, die er mitträgt. Geduld ist hier keine Schwäche, sondern Methode.",
    traits: ["Bedeutungssuche", "Emotionale Genauigkeit", "Langer Atem"],
  },
  {
    id: "der-offene",
    gate: "c",
    resilience: "reflektiert",
    name: "Der Offene",
    tagline: "Was er zulässt, prüft er vorher genau. Danach lässt er es wirklich hinein.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Offene verbindet Wachsamkeit mit echter Zugänglichkeit. Vertrauen entsteht bei ihm aus wiederholter Erfahrung, nicht aus Naivität.",
    traits: ["Reflektierte Empathie", "Vorsichtiges Vertrauen", "Aufmerksames Zuhören"],
  },
  {
    id: "der-starke",
    gate: "d",
    resilience: "sovereign",
    name: "Der Starke",
    tagline: "Intensität ist bei ihm kein Ausbruch. Es ist die Grundlautstärke, mit der er lebt.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Starke trägt Energie nach außen und hält sie zugleich unter eigener Kontrolle. Andere spüren seine Präsenz, bevor er ein Wort sagt.",
    traits: ["Präsenz", "Emotionale Wucht", "Souveräne Intensität"],
  },
  {
    id: "der-freie",
    gate: "d",
    resilience: "reflektiert",
    name: "Der Freie",
    tagline: "Bewegung ist sein Ausgangspunkt. Bindung entsteht nur, wenn sie ihn nicht einengt.",
    description:
      "Platzhaltertext im Ton des Archetyps. Der Freie prüft jede Verpflichtung daraufhin, ob sie ihm Raum lässt. Wo dieser Raum bleibt, geht er weiter und tiefer als die meisten.",
    traits: ["Unabhängigkeit", "Geprüfte Bindung", "Beweglicher Fokus"],
  },
];

export function getArchetype(id: string): Archetype | undefined {
  return ARCHETYPES.find((a) => a.id === id);
}

export function resolveArchetype(gate: GateId, resilience: Resilience): Archetype {
  const match = ARCHETYPES.find((a) => a.gate === gate && a.resilience === resilience);
  if (!match) throw new Error(`No archetype mapped for ${gate}/${resilience}`);
  return match;
}
