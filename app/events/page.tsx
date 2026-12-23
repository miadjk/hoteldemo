import { Button } from "@/components/Button";
import { CallToAction } from "@/components/CallToAction";
import { Photo } from "@/components/Photo";
import { PageIntro } from "@/components/Section";
import { events } from "@/data/events";
import { peso } from "@/data/rates";
import { pageMeta } from "@/data/seo";
import { contact } from "@/data/site";

export const metadata = pageMeta("Events", "Sample packages for beach weddings, birthdays and company outings at Cho Hotel & Resort in Mati City.", "/events/", "wedding");

export default function Events() {
  return (
    <>
      <PageIntro title="Bring everyone"><p>Three kinds of gathering we would love to host. Packages and prices are samples for this concept.</p></PageIntro>
      <div className="page pb-8">
        {events.map((e, i) => (
          <section key={e.id} id={e.id} className="border-t border-sand py-12 lg:py-20">
            <div className="grid items-center gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-16">
              <Photo name={e.image} priority={i === 0} className={`aspect-[4/3] ${i % 2 ? "md:order-2 lg:col-span-6" : "lg:col-span-7"}`} />
              <div className={i % 2 ? "lg:col-span-6" : "lg:col-span-5"}>
                <h2 className="title-lg">{e.title}</h2>
                <p className="mt-4 text-lg">{e.intro}</p>
                <Button href={contact.messenger.href} variant="outline" icon="message" className="mt-6">Ask about {e.title.toLowerCase()}</Button>
              </div>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {e.packages.map((p) => (
                <article key={p.name} className="bg-sand-soft p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="title-md">{p.name}</h3>
                    <p>From <strong className="font-serif text-3xl font-semibold">{peso(p.price)}</strong> {p.unit}</p>
                  </div>
                  <p className="mt-1">{p.guests}</p>
                  <ul className="mt-5 divide-y divide-sand border-t border-sand">{p.items.map((x) => <li key={x} className="py-2.5">{x}</li>)}</ul>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CallToAction title="Have a date in mind?" text="Message us the occasion, the date and a rough guest count. We will take it from there." />
    </>
  );
}
