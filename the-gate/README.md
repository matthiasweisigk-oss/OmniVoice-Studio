# The Gate — Klickdummy (by 33Buddhas)

Ein durchklickbarer Mockup des Funnels von **The Gate**, einem psychometrischen
Self-Discovery-Instrument von 33Buddhas.

**Kein Teil des OmniVoice-Studio-Produkts.** Dieses Verzeichnis ist ein
eigenständiges Next.js-Projekt und wird bewusst getrennt vom
`frontend`-Workspace gehalten (eigenes `package.json`/Lockfile, kein
Eintrag in den Bun-Workspaces, keine Auswirkung auf `bun.lock` oder die
OmniVoice-CI/Docker-Pipeline).

Keine Produktionsreife, keine echte Persistenz, kein Backend — Zustand wird
nur im `localStorage` des Browsers gehalten (`lib/funnel-store.tsx`), alle
Texte außer der verbindlichen Copy sind Platzhalter.

## Starten

```bash
cd the-gate
npm install
npm run dev
```

Öffnet auf `http://localhost:3000`.

## Flow

`/` → `/gate` → `/kalibrierung` → `/resilienz` → `/reveal` → `/archetyp/[id]`

Support-Seiten (nav-erreichbar, nicht Teil des linearen Funnels):
`/wissenschaft`, `/studio`, `/pricing`.

## Struktur

- `lib/gates.ts` — die vier Tore (Material/Farbe/Kinetik), interne
  Codenamen sind nur Code-Kommentare und erscheinen nie im UI.
- `lib/calibration.ts`, `lib/resilience.ts` — die 9 Kalibrierungs- und 5
  Resilienz-Slideritems inkl. Platzhalter-Scoring/Reconciliation-Schwelle.
- `lib/archetypes.ts` — Mapping der 8 Archetypen auf Tor × Resilienz.
- `components/GateGrid.tsx` / `GateSlab.tsx` — das Kernstück: 2×2-Grid,
  Positions-Randomisierung pro Page-Load, Material- (Fokus-Achse) und
  Kinetik-Encoding (Handlung-Achse), hartkantiger Hover-Spotlight.
- `components/TransitionOverlay.tsx` — Tunnel-/Parallax-Passage beim
  Tor-Wechsel, mit Cut/Fade-Fallback für `prefers-reduced-motion`.

## Bekannte Vereinfachungen

- Reconciliation-Schwelle in `lib/calibration.ts` ist ein Platzhalter
  (> 1 Skalenpunkt Abweichung), noch nicht produktseitig austariert.
- Archetyp-Naming ("Der Klare" vs. "Der Bestimmte") ist bewusst offen
  markiert (`nameOpen`).
- Keine Auth, kein Payment, keine B2B-Flows.
