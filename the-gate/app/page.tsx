import Link from "next/link";
import { BuddhasWordmark } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <BuddhasWordmark />
        <nav className="hidden gap-6 font-mono text-[11px] uppercase tracking-widest2 text-paper/50 md:flex">
          <Link href="/wissenschaft" className="hover:text-paper">
            Wissenschaft
          </Link>
          <Link href="/studio" className="hover:text-paper">
            Studio
          </Link>
        </nav>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
          Ein Instrument von 33Buddhas
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl uppercase leading-[0.95] tracking-wide md:text-7xl">
          The Gate
        </h1>
        <p className="mt-8 max-w-xl text-balance text-base leading-relaxed text-paper/70 md:text-lg">
          Ein psychometrisches Instrument zur Selbsteinordnung. Aufgebaut auf vier
          Messachsen, kalibriert über neun Reaktionen, verifiziert durch eine
          Reflexionsschicht. Kein Persönlichkeitstest im üblichen Sinn — ein Messvorgang.
        </p>

        <div className="mt-12">
          <Link href="/gate">
            <Button variant="primary">Instrument betreten</Button>
          </Link>
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest2 text-paper/35">
          Dauer ca. 6 Minuten · Keine Anmeldung erforderlich
        </p>
      </section>

      <footer className="px-6 py-6 text-center font-mono text-[10px] uppercase tracking-widest2 text-paper/30 md:px-12">
        33Buddhas Studio — Precision Self-Assessment
      </footer>
    </main>
  );
}
