"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navLeft, navRight, type NavLink } from "@/data/site";
import { BookingLinks, DemoButton } from "./Button";
import { DemoTrigger } from "./DemoDialog";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

function NavItem({ link, path }: { link: NavLink; path: string }) {
  const active = path.startsWith(link.href);
  return (
    <li>
      <Link
        href={link.href}
        aria-current={active ? "page" : undefined}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center border-b-2 transition-colors hover:border-sand ${active ? "border-palm" : "border-transparent"}`}
      >
        {link.label}
      </Link>
    </li>
  );
}

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    menu.current?.close();
  }, [path]);

  // The menu button is hidden on desktop, so do not leave the menu open there.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-background">
      <div className="page grid min-h-20 grid-cols-[1fr_auto_1fr] items-center gap-3 lg:gap-6">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-8">
            {navLeft.map((l) => <NavItem key={l.href} link={l} path={path} />)}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-haspopup="dialog"
          className="-ml-2 inline-flex size-12 items-center justify-center justify-self-start lg:hidden"
        >
          <Icon name="menu" className="size-7" />
          <span className="sr-only">Open menu</span>
        </button>

        <Logo />

        <div className="flex items-center justify-end gap-5 xl:gap-8">
          <nav aria-label="More" className="hidden lg:block">
            <ul className="flex gap-5 xl:gap-8">
              {navRight.map((l) => <NavItem key={l.href} link={l} path={path} />)}
            </ul>
          </nav>
          <div className="hidden md:block">
            <DemoButton className="whitespace-nowrap px-4!">Message Us to Book</DemoButton>
          </div>
          <DemoTrigger className="-mr-2 inline-flex size-12 items-center justify-center md:hidden">
            <Icon name="phone" />
            <span className="sr-only">Call us</span>
          </DemoTrigger>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background text-ink backdrop:bg-ink/40"
      >
        <div className="page flex min-h-full flex-col pb-10">
          <div className="grid min-h-20 grid-cols-[1fr_auto_1fr] items-center">
            <button type="button" onClick={close} className="-ml-2 inline-flex size-12 items-center justify-center">
              <Icon name="close" className="size-7" />
              <span className="sr-only">Close menu</span>
            </button>
            <span onClick={close}><Logo /></span>
          </div>
          <nav aria-label="Menu" className="flex grow flex-col justify-center py-6">
            <ul className="mx-auto w-full max-w-md divide-y divide-sand border-y border-sand text-center">
              {[...navLeft, ...navRight].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={path.startsWith(l.href) ? "page" : undefined}
                    className="flex min-h-14 items-center justify-center font-serif text-3xl font-medium transition-colors hover:bg-sand-soft aria-[current=page]:text-palm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <BookingLinks className="mx-auto w-full max-w-md" />
        </div>
      </dialog>
    </header>
  );
}
