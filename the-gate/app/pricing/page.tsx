import { SupportNav } from "@/components/SupportNav";

const TIERS = [
  {
    name: "Messung",
    price: "kostenlos",
    features: ["Archetyp-Ergebnis", "Vier-Achsen-Übersicht", "Ein Durchlauf"],
  },
  {
    name: "Vollständiges Profil",
    price: "Platzhalter €",
    features: ["Vollständiger Archetyp-Bericht", "Achsen im Detail", "Re-Kalibrierung"],
    highlighted: true,
  },
  {
    name: "Studio",
    price: "auf Anfrage",
    features: ["Team-Profile", "Vergleichsansicht", "Betreute Auswertung"],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-ink">
      <SupportNav />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/50">Preise</p>
        <h1 className="mt-4 font-display text-4xl uppercase leading-tight tracking-wide md:text-5xl">
          Platzhalter-Pricing
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Platzhaltertext. Struktur und Preise sind noch nicht final ausformuliert.
        </p>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`border p-8 ${tier.highlighted ? "border-paper/60" : "border-paper/15"}`}
            >
              <h2 className="font-mono text-sm uppercase tracking-widest2 text-paper/80">{tier.name}</h2>
              <p className="mt-4 font-display text-2xl uppercase">{tier.price}</p>
              <ul className="mt-6 space-y-2">
                {tier.features.map((f) => (
                  <li key={f} className="text-sm text-paper/60">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
