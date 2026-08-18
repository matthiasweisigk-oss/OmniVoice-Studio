import Link from "next/link";
import { BuddhasWordmark } from "./Logo";

export function SupportNav() {
  return (
    <header className="flex items-center justify-between px-6 py-6 md:px-12">
      <Link href="/">
        <BuddhasWordmark />
      </Link>
      <nav className="flex gap-6 font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
        <Link href="/wissenschaft" className="hover:text-paper">
          Wissenschaft
        </Link>
        <Link href="/studio" className="hover:text-paper">
          Studio
        </Link>
        <Link href="/pricing" className="hover:text-paper">
          Pricing
        </Link>
      </nav>
    </header>
  );
}
