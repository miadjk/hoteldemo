import Link from "next/link";
import { contact, footerGroups, site } from "@/data/site";
import { Logo } from "./Logo";

const linkCls = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-palm pb-20 text-white md:pb-0">
      <div className="page grid gap-12 pt-16 pb-12 md:grid-cols-2 lg:grid-cols-[1.1fr_2.2fr_1.3fr] lg:gap-12 lg:pt-24 lg:pb-20">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo className="origin-left scale-[1.35]" />
          <p className="mt-8 max-w-xs">A small beach resort imagined for the Pacific side of Davao Oriental.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {footerGroups.map((g) => (
            <div key={g.title}>
              <h2 className="text-2xl">{g.title}</h2>
              <ul className="mt-3">
                {g.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div>
          <h2 className="text-2xl">Contact</h2>
          <ul className="mt-3">
            <li><a href={contact.phone.href} className={linkCls}>{contact.phone.label}</a></li>
            <li><a href={contact.email.href} className={linkCls}>{contact.email.label}</a></li>
            <li><a href={contact.messenger.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{contact.messenger.label}<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
          <address className="mt-2 not-italic">{contact.address}</address>
          <p className="mt-5 border-t border-white/30 pt-4">{contact.note}</p>
        </div>
      </div>
      <div className="border-t border-white/30">
        <div className="page flex flex-col gap-1 py-6 sm:flex-row sm:justify-between">
          <p>{site.credit}</p>
          <p>{site.name} is not a real property.</p>
        </div>
      </div>
    </footer>
  );
}
