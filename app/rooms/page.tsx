import Link from "next/link";
import { Button } from "@/components/Button";
import { CallToAction } from "@/components/CallToAction";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { PageIntro, SampleNote } from "@/components/Section";
import { peso } from "@/data/rates";
import { rooms } from "@/data/rooms";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta("Rooms", "Four room types at Cho, from a garden room for two to a beachfront villa, with sample nightly rates, bed types and inclusions.", "/rooms/", "room-villa-1");

export default function Rooms() {
  return (
    <>
      <PageIntro title="Four ways to sleep well">
        <p>Every room includes breakfast, the pool and the beach. What changes is the view and how many of you there are.</p>
        <SampleNote className="mt-8" />
      </PageIntro>
      <div className="page pb-16 md:pb-24">
        {rooms.map((r, i) => (
          <article key={r.slug} className="grid items-center gap-8 border-t border-sand py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-16 lg:py-20">
            <Link href={`/rooms/${r.slug}/`} tabIndex={-1} aria-hidden="true" className={`group block self-start lg:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <Photo name={r.images[0]} decorative priority={i === 0} className="aspect-[4/3] md:aspect-[4/5] lg:aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
            </Link>
            <div className="lg:col-span-5">
              <h2 className="title-lg">{r.name}</h2>
              <p className="mt-3 text-lg">{r.tagline}</p>
              <p className="mt-5"><strong className="font-serif text-4xl font-semibold">{peso(r.weekday)}</strong> a night on weekdays</p>
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y border-sand py-5">
                <dt className="font-bold">Sleeps</dt><dd>{r.capacity}</dd>
                <dt className="font-bold">Beds</dt><dd>{r.bed}</dd>
              </dl>
              <ul className="mt-5 grid gap-2">
                {r.inclusions.map((x) => (
                  <li key={x} className="flex gap-3"><Icon name="check" className="size-6 text-ocean" />{x}</li>
                ))}
              </ul>
              <Button href={`/rooms/${r.slug}/`} className="mt-7">View {r.name}</Button>
            </div>
          </article>
        ))}
      </div>
      <CallToAction title="Not sure which one?" text="Tell us who is coming and we will suggest a room that fits." />
    </>
  );
}
