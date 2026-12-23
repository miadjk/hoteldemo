import { CallToAction } from "@/components/CallToAction";
import { PalmShadow } from "@/components/PalmShadow";
import { Photo } from "@/components/Photo";
import { Heading, PageIntro } from "@/components/Section";
import { menu, restaurants } from "@/data/dining";
import { peso } from "@/data/rates";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta("Dining", "Three places to eat at Cho: all-day Filipino dishes at Hapag, seafood at Baga Grill and drinks at Dapit-hapon. See hours and a sample menu.", "/dining/", "filipino-food");

export default function Dining() {
  return (
    <>
      <PageIntro title="Come hungry, stay for the coals"><p>Filipino cooking with plenty of vinegar, coconut and smoke. You do not need a room to book a table.</p></PageIntro>
      <div className="page grid gap-12 pb-16 md:grid-cols-2 md:gap-8 md:pb-24 lg:grid-cols-3">
        {restaurants.map((r, i) => (
          <article key={r.name} className={i === 0 ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-8 lg:col-span-1 lg:block" : ""}>
            <Photo name={r.image} priority={i === 0} className="aspect-[4/3] lg:aspect-[4/5]" />
            <div>
              <h2 className={`title-lg mt-6 ${i === 0 ? "md:max-lg:mt-0" : ""}`}>{r.name}</h2>
              <p className="mt-1 font-bold text-palm">{r.kind}</p>
              <p className="mt-3">{r.description}</p>
              <dl className="mt-5 divide-y divide-sand border-y border-sand">
                {r.hours.map((h) => (
                  <div key={h.label} className="flex flex-wrap justify-between gap-x-4 py-3"><dt className="font-bold">{h.label}</dt><dd>{h.time}</dd></div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
      <section className="relative isolate bg-sand-soft">
        <PalmShadow className="-z-10" />
        <div className="page section">
          <Heading title="The menu"><p>A sample menu with sample prices. Tell us about allergies when you order.</p></Heading>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {menu.map((g) => (
              <section key={g.title}>
                <h3 className="title-md border-b border-sand pb-3">{g.title}</h3>
                <ul>
                  {g.items.map((d) => (
                    <li key={d.name} className="flex justify-between gap-6 border-b border-sand py-4">
                      <div><h4 className="font-bold">{d.name}</h4><p>{d.text}</p></div>
                      <p className="font-bold">{peso(d.price)}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CallToAction title="Save a table" text="Message us with the day, the time and how many are eating. Walk-ins are fine too." />
    </>
  );
}
