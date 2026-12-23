"use client";

import { createContext, useCallback, useContext, useRef, type KeyboardEvent, type ReactNode } from "react";
import { demo } from "@/data/site";
import { Button } from "./Button";
import { Icon } from "./Icon";

const OpenDemo = createContext<(trigger: HTMLElement) => void>(() => {});

/** Holds the one popup shared by every message, call and email button. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const open = useCallback((from: HTMLElement) => {
    trigger.current = from;
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);
  const close = () => dialog.current?.close();

  // showModal() makes the page inert. This also stops Tab from leaving for the browser toolbar.
  const keepFocus = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;
    const items = e.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
    const edge = e.shiftKey ? items[0] : items[items.length - 1];
    if (document.activeElement !== edge && document.activeElement !== e.currentTarget) return;
    e.preventDefault();
    (e.shiftKey ? items[items.length - 1] : items[0]).focus();
  };

  return (
    <OpenDemo value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="demo-title"
        aria-describedby="demo-text"
        onKeyDown={keepFocus}
        // The panel fills the dialog, so a click on the dialog itself landed outside the panel.
        onClick={(e) => e.target === e.currentTarget && close()}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border border-sand bg-background text-ink backdrop:bg-ink/60"
      >
        <div className="relative px-6 pt-16 pb-8 text-center sm:px-10 sm:pb-10">
          <h2 id="demo-title" className="title-md">{demo.title}</h2>
          <p id="demo-text" className="mt-4">{demo.text}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={demo.contact.href} icon="mail">{demo.contact.label}</Button>
            <Button href={demo.portfolio.href} variant="outline">{demo.portfolio.label}</Button>
          </div>
          <button type="button" onClick={close} className="absolute top-2 right-2 inline-flex min-h-12 items-center gap-2 px-3 font-bold transition-colors hover:text-palm">
            Close
            <Icon name="close" className="size-5" />
          </button>
        </div>
      </dialog>
    </OpenDemo>
  );
}

export function DemoTrigger({ children, className }: { children: ReactNode; className?: string }) {
  const open = useContext(OpenDemo);
  return (
    <button type="button" aria-haspopup="dialog" onClick={(e) => open(e.currentTarget)} className={className}>
      {children}
    </button>
  );
}
