import type { ReactNode } from "react";
import { site } from "@/data/site";
import { PalmShadow } from "./PalmShadow";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative isolate">
      <PalmShadow className="-z-10" />
      <div className="page py-14 text-center md:py-20 lg:py-24">
        <h1 className="title-xl mx-auto max-w-4xl">{title}</h1>
        <div className="mx-auto mt-6 max-w-xl text-lg">{children}</div>
      </div>
    </div>
  );
}

export function Heading({ title, children, id }: { title: string; children?: ReactNode; id?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 id={id} className="title-lg">{title}</h2>
      {children && <div className="mt-4 text-lg">{children}</div>}
    </div>
  );
}

export function SampleNote({ className = "" }: { className?: string }) {
  return (
    <p className={`mx-auto w-fit border-y border-sand px-5 py-2.5 text-center text-base ${className}`}>{site.sampleRates}</p>
  );
}
