import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingLinks, TextLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Mosaic } from "@/components/Mosaic";
import { Photo } from "@/components/Photo";
import { rateNotes, peso } from "@/data/rates";
import { rooms } from "@/data/rooms";
import { pageMeta } from "@/data/seo";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => rooms.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const r = rooms.find((x) => x.slug === slug);
  if (!r) return {};
  return pageMeta(r.name, `${r.tagline} ${r.capacity}, ${r.bed}. Sample rate from ${peso(r.weekday)} a night.`, `/rooms/${slug}/`, r.images[0]);
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = rooms.find((x) => x.slug === slug);
  if (!room) notFound();
  const facts = [["Sleeps", room.capacity], ["Beds", room.bed], ["Size", room.size], ["View", room.view]];

  return (
    <>
      <div className="page pt-4 md:pt-6">
        <TextLink href="/rooms/">All rooms</TextLink>
        <div className="mx-auto max-w-3xl pt-4 pb-10 text-center md:pb-14">
          <h1 className="title-xl">{room.name}</h1>
          <p className="mt-5 text-lg">{room.tagline}</p>
        </div>
        <Mosaic shown={room.images} />
      </div>

      <div className="page section grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 className="title-lg">About the room</h2>
          {room.description.map((p) => <p key={p} className="mt-5 max-w-prose text-lg">{p}</p>)}
          <dl className="mt-10 grid grid-cols-2 border-t border-sand sm:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="border-b border-sand py-5 pr-4"><dt>{k}</dt><dd className="mt-1 font-bold">{v}</dd></div>
            ))}
          </dl>
          <h2 className="title-lg mt-14">Amenities</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {room.amenities.map((g) => (
              <div key={g.title}>
                <h3 className="text-2xl">{g.title}</h3>
                <ul className="mt-3 grid gap-2">{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <aside aria-label="Rates and booking" className="self-start border border-sand bg-sand-soft p-6 md:p-9 lg:sticky lg:top-28 lg:col-span-5">
          <dl className="divide-y divide-sand">
            {[["Weekday night", room.weekday], ["Weekend night", room.weekend]].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                <dt>{k}</dt><dd className="font-serif text-4xl font-semibold">{peso(v as number)}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-sand pt-4">{site.sampleRates}. {rateNotes[0]}</p>
          <h2 className="mt-6 text-2xl">Included</h2>
          <ul className="mt-3 grid gap-2">
            {room.inclusions.map((x) => <li key={x} className="flex gap-3"><Icon name="check" className="size-6 text-palm" />{x}</li>)}
          </ul>
          <BookingLinks className="mt-7 sm:grid sm:grid-cols-2 sm:[&>:first-child]:col-span-2" />
        </aside>
      </div>

      <section className="border-t border-sand">
        <div className="page section">
          <h2 className="title-lg text-center">Other rooms</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {rooms.filter((r) => r.slug !== slug).map((r) => (
              <li key={r.slug}>
                <Link href={`/rooms/${r.slug}/`} className="group block">
                  <Photo name={r.images[0]} decorative imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                  <h3 className="mt-4 text-2xl">{r.name}</h3>
                  <p className="mt-1">{peso(r.weekday)} a night, {r.capacity}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
