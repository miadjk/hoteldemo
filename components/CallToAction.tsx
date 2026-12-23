import { BookingLinks } from "./Button";
import { PalmShadow } from "./PalmShadow";

export function CallToAction({ title = "Tell us your dates", text = "Send the nights you want and how many are coming. We will reply with what is open and what it costs." }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate border-t border-sand bg-sand-soft">
      <PalmShadow side="left" className="-z-10" />
      <div className="page section text-center">
        <h2 className="title-lg">{title}</h2>
        <p className="mx-auto mt-4 mb-8 max-w-lg text-lg">{text}</p>
        <BookingLinks />
      </div>
    </section>
  );
}
