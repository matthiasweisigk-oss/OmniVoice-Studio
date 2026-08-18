import { SupportNav } from "@/components/SupportNav";

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-ink">
      <SupportNav />
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/50">Herkunft</p>
        <h1 className="mt-4 font-display text-4xl uppercase leading-tight tracking-wide md:text-5xl">
          33Buddhas Studio
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Platzhaltertext. 33Buddhas ist das Studio hinter The Gate. Es baut Instrumente zur
          Selbsteinordnung, keine Wellness-Produkte — jede Ausgabe soll überprüfbar, wiederholbar
          und nüchtern begründet sein.
        </p>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Platzhaltertext. Diese Seite ist ein Platzhalter für Studio-Profil, Team und
          Veröffentlichungen und wird vor Launch ersetzt.
        </p>
      </section>
    </main>
  );
}
