import type { Metadata } from "next";
import Link from "next/link";
import { Button, TextLink } from "@/components/Button";
import { CallToAction } from "@/components/CallToAction";
import { Carousel } from "@/components/Carousel";
import { Icon } from "@/components/Icon";
import { PalmShadow } from "@/components/PalmShadow";
import { Photo } from "@/components/Photo";
import { ResortMap } from "@/components/ResortMap";
import { Heading } from "@/components/Section";
import { menu } from "@/data/dining";
import { peso } from "@/data/rates";
import { rooms } from "@/data/rooms";
import { pageMeta } from "@/data/seo";
import { contact, highlights, site } from "@/data/site";

export const metadata: Metadata = {
  ...pageMeta("Beach resort in Mati City, Davao Oriental", site.description, "/"),
  title: { absolute: `${site.name} | Beach resort in Mati City, Davao Oriental` },
};

export default function Home() {
  const [first, second] = rooms.filter((r) => r.featured);
  const preview = [menu[0].items[0], menu[1].items[0], menu[2].items[0], menu[3].items[0]];

  return (
    <>
      <section className="relative isolate">
        <PalmShadow className="-z-10" />
        <div className="page pt-10 pb-10 text-center md:pt-16 md:pb-14">
          <h1 className="title-xl mx-auto max-w-4xl">Where Mati slows down to the pace of the tide</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg">Garden rooms, a villa by the sea and fish straight off the coals, on the Pacific side of Davao Oriental.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={contact.messenger.href} icon="message">Message Us to Book</Button>
            <Button href="/rooms/" variant="outline">See the rooms</Button>
          </div>
        </div>
        <Photo name="hero-beach" priority className="mx-auto aspect-[4/3] max-w-[120rem] sm:aspect-[16/9] lg:aspect-[2.2/1]" />
      </section>

      <section aria-label="Highlights" className="page section">
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
          {highlights.map((h) => (
            <li key={h.title} className="flex gap-5 border-t border-sand pt-6">
              <Icon name={h.icon} className="size-10 text-ocean" />
              <div>
                <h2 className="text-2xl">{h.title}</h2>
                <p className="mt-1.5">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="page pb-16 md:pb-24 lg:pb-32">
        <Heading title="Two rooms to start with"><p>One for the whole family, one for the sound of the sea.</p></Heading>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8 lg:mt-16 lg:grid-cols-12">
          {[first, second].map((r, i) => (
            <article key={r.slug} className={i === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-28"}>
              <Link href={`/rooms/${r.slug}/`} className="group rise block">
                <Photo name={r.images[0]} decorative className={i === 0 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[4/5]"} imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                <h3 className="title-md mt-6">{r.name}</h3>
              </Link>
              <p className="mt-2 max-w-md">{r.tagline}</p>
              <p className="mt-3">From <strong>{peso(r.weekday)}</strong> a night, {r.capacity} <span className="block">{site.sampleRates}</span></p>
              <TextLink href={`/rooms/${r.slug}/`} className="mt-1">See the {r.name}</TextLink>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-sand">
        <div className="page mb-10 md:mb-14">
          <Heading title="Days here fill themselves"><p>Go out on the water, or let the water come to you.</p></Heading>
        </div>
        <Carousel />
      </section>

      <section className="relative isolate bg-sand-soft">
        <PalmShadow className="-z-10" />
        <div className="page section">
          <Heading title="Find your way around"><p>Tap a pin to see what is there. The map is an illustration of an imagined property.</p></Heading>
          <div className="mt-10 md:mt-14"><ResortMap /></div>
        </div>
      </section>

      <section className="page section grid items-center gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-16">
        <Photo name="filipino-food" className="rise aspect-[4/3] md:aspect-[4/5] lg:col-span-6" />
        <div className="lg:col-span-6">
          <h2 className="title-lg">Supper smells like charcoal and calamansi</h2>
          <p className="mt-4 text-lg">Three places to eat, one kitchen garden, and a grill that starts at four in the afternoon.</p>
          <ul className="mt-8 divide-y divide-sand border-y border-sand">
            {preview.map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-6 py-4">
                <div>
                  <h3 className="text-2xl">{d.name}</h3>
                  <p>{d.text}</p>
                </div>
                <p className="font-bold">{peso(d.price)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4">Sample menu and prices.</p>
          <Button href="/dining/" variant="outline" className="mt-6">See the full menu</Button>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
