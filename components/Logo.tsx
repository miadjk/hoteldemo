import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Cho Hotel & Resort, home" className={`inline-flex min-h-11 flex-col items-center justify-center leading-none ${className}`}>
      <span className="pl-[0.16em] font-serif text-[2.5rem] font-semibold leading-[0.8] tracking-[0.16em]">CHO</span>
      <span className="mt-1.5 whitespace-nowrap text-xs leading-none tracking-[0.06em]">Hotel &amp; Resort</span>
    </Link>
  );
}
