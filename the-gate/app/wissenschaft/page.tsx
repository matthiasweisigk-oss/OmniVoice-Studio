import { SupportNav } from "@/components/SupportNav";

const PRINCIPLES = [
  {
    title: "Zwei Kanäle, unabhängig gemessen",
    body: "Platzhaltertext. Reaktion und Selbstauskunft werden getrennt erfasst, bevor sie gegeneinander abgeglichen werden. Das reduziert den Effekt sozial erwünschter Antworten.",
  },
  {
    title: "Reconciliation statt stiller Korrektur",
    body: "Platzhaltertext. Wenn Reaktion und Kalibrierung auseinanderlaufen, wird das sichtbar gemacht statt verworfen. Der Nutzer sieht den Abgleich, nicht nur das Ergebnis.",
  },
  {
    title: "Resilienz getrennt von Fokus und Handlung",
    body: "Platzhaltertext. Die dritte Achse wird bewusst zuletzt erhoben, um die ersten beiden Messungen nicht zu kontaminieren.",
  },
];

export default function WissenschaftPage() {
  return (
    <main className="min-h-screen bg-ink">
      <SupportNav />
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/50">Methodik</p>
        <h1 className="mt-4 font-display text-4xl uppercase leading-tight tracking-wide md:text-5xl">
          Wie The Gate misst
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Platzhaltertext. The Gate kombiniert eine unmittelbare Reaktionsmessung mit einer
          strukturierten Selbstkalibrierung. Das Instrument ist noch in aktiver Entwicklung —
          diese Seite beschreibt den aktuellen Stand, nicht die finale Methodenveröffentlichung.
        </p>

        <div className="mt-16 grid gap-10 border-t border-paper/10 pt-10 md:grid-cols-1">
          {PRINCIPLES.map((p) => (
            <div key={p.title}>
              <h2 className="font-mono text-sm uppercase tracking-widest2 text-paper/80">{p.title}</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-paper/60">{p.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
