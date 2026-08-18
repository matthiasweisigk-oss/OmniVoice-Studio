import { GateGrid } from "@/components/GateGrid";

export default function GatePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-ink px-4 py-12">
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
          Nicht wählen. Reagieren.
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
          Ein Tor fällt dir auf.
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
          Folge ihm.
        </p>
      </div>

      <GateGrid />
    </main>
  );
}
