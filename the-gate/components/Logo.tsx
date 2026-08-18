import { cn } from "@/lib/utils";

export function GateGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 56V26C10 15 19.5 6 32 6C44.5 6 54 15 54 26V56"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M18 56V29C18 21 24 15 32 15C40 15 46 21 46 29V56"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.55"
      />
    </svg>
  );
}

export function GateWordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <GateGlyph className="text-paper" />
      <span className="font-display text-3xl uppercase tracking-wide leading-none">The Gate</span>
      <span className="font-mono text-[10px] uppercase tracking-widest2 text-paper/50">by 33Buddhas</span>
    </div>
  );
}

export function BuddhasWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-mono text-sm uppercase tracking-widest2 text-paper/70", className)}>
      33Buddhas
    </span>
  );
}
