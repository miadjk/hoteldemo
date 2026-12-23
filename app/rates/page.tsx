import Link from "next/link";
import type { ReactNode } from "react";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { PageIntro, SampleNote } from "@/components/Section";
import { cottages, dayTour, entrance, peso, rateNotes } from "@/data/rates";
import { rooms } from "@/data/rooms";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta("Rates", "Sample rates in Philippine pesos for overnight stays, day tours, cottages and entrance at Cho Hotel & Resort.", "/rates/", "pool");

type Row = { label: string; detail: string; price: number };

function RateList({ rows }: { rows: Row[] }) {
  return (
    <dl className="border-t border-sand">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between gap-6 border-b border-sand py-4">
          <dt><span className="block font-bold">{r.label}</span>{r.detail}</dt>
          <dd className="shrink-0 font-serif text-3xl font-semibold">{peso(r.price)}</dd>
        </div>
      ))}
    </dl>
  );
}

function Block({ id, title, intro, children }: { id: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-8 border-t border-sand py-12 lg:grid-cols-12 lg:gap-16 lg:py-20">
      <div className="lg:col-span-4">
        <h2 id={`${id}-title`} className="title-lg">{title}</h2>
        <div className="mt-4">{intro}</div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

export default function Rates() {
  return (
    <>
      <PageIntro title="What it costs">
        <p>All prices are in Philippine pesos. Room rates are per night, and everything else is per day.</p>
        <SampleNote className="mt-8" />
      </PageIntro>
      <div className="page pb-10">
        <Block id="overnight" title="Overnight" intro={<ul className="grid gap-3">{rateNotes.slice(0, 3).map((n) => <li key={n}>{n}</li>)}</ul>}>
          <table className="w-full text-left">
            <caption className="sr-only">Nightly room rates for weekdays and weekends</caption>
            <thead className="border-b border-palm">
              <tr>
                <th scope="col" className="py-3 pr-3">Room</th>
                <th scope="col" className="py-3 pr-3 text-right">Weekday</th>
                <th scope="col" className="py-3 text-right">Weekend</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.slug} className="border-b border-sand">
                  <th scope="row" className="py-3 pr-3 font-normal">
                    <Link href={`/rooms/${r.slug}/`} className="flex min-h-11 items-center font-bold text-palm underline decoration-sand decoration-2 underline-offset-4 hover:decoration-palm">{r.name}</Link>
                    {r.capacity}
                  </th>
                  <td className="py-3 pr-3 text-right font-serif text-2xl font-semibold sm:text-3xl">{peso(r.weekday)}</td>
                  <td className="py-3 text-right font-serif text-2xl font-semibold sm:text-3xl">{peso(r.weekend)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Block>
        <Block id="day-tour" title="Day tour" intro={
          <>
            <p>{dayTour.hours}. Each ticket includes:</p>
            <ul className="mt-4 grid gap-2">{dayTour.includes.map((x) => <li key={x} className="flex gap-3"><Icon name="check" className="size-6 text-ocean" />{x}</li>)}</ul>
          </>
        }><RateList rows={dayTour.rows} /></Block>
        <Block id="cottages" title="Cottages" intro={<p>Rented for the day, {dayTour.hours}. {rateNotes[3]}</p>}><RateList rows={cottages} /></Block>
        <Block id="entrance" title="Entrance" intro={<p>For beach and pool access without a meal. Overnight and day tour guests do not pay this.</p>}><RateList rows={entrance} /></Block>
      </div>
      <CallToAction title="Ask for a total" text="Send your dates and group size, and we will add it up for you." />
    </>
  );
}
