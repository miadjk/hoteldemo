import Link from "next/link";
import { promo } from "@/data/site";

export function Promo() {
  return (
    <aside aria-label="Offer" className="border-b border-sand bg-sand-soft">
      <Link href={promo.href} className="page flex min-h-11 items-center justify-center gap-3 py-2 text-sm leading-snug">
        <span className="shrink-0 bg-coral px-2 py-0.5 font-bold">{promo.tag}</span>
        <span className="underline-offset-4 hover:underline">{promo.text}</span>
      </Link>
    </aside>
  );
}
