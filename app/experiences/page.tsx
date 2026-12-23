import { CallToAction } from "@/components/CallToAction";
import { PalmShadow } from "@/components/PalmShadow";
import { Photo } from "@/components/Photo";
import { Heading, PageIntro } from "@/components/Section";
import { activityGroups } from "@/data/activities";
import { attractions } from "@/data/attractions";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta("Experiences", "Surf lessons, island hopping, hilot massage and kids' activities at Cho, plus real places to visit around Mati City.", "/experiences/", "surfing");

const jump = "inline-flex min-h-11 items-center px-2 font-bold text-palm underline decoration-sand decoration-2 underline-offset-[6px] hover:decoration-palm";

export default function Experiences() {
  return (
    <>
      <PageIntro title="Salt water before lunch, hilot after">
        <p>Everything can be arranged at the front desk the day before. Prices are samples for this concept.</p>
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap justify-center gap-x-1">
            {activityGroups.map((g) => <li key={g.id}><a href={`#${g.id}`} className={jump}>{g.title}</a></li>)}
            <li><a href="#nearby" className={jump}>Nearby</a></li>
          </ul>
        </nav>
      </PageIntro>
      <div className="page pb-8">
        {activityGroups.map((g, i) => (
          <section key={g.id} id={g.id} className="grid items-center gap-8 border-t border-sand py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-16 lg:py-20">
            <Photo name={g.image} priority={i === 0} className={`aspect-[4/3] md:aspect-[4/5] lg:col-span-6 lg:aspect-[5/4] ${i % 2 ? "md:order-2" : ""}`} />
            <div className="lg:col-span-6">
              <h2 className="title-lg">{g.title}</h2>
              <p className="mt-4 text-lg">{g.intro}</p>
              <ul className="mt-6 divide-y divide-sand border-y border-sand">
                {g.items.map((a) => (
                  <li key={a.name} className="grid gap-x-6 py-4 sm:grid-cols-[1fr_auto]">
                    <div><h3 className="text-2xl">{a.name}</h3><p>{a.text}</p></div>
                    <p className="mt-1 sm:max-w-40 sm:text-right"><strong className="mr-2 sm:mr-0 sm:block">{a.price}</strong>{a.duration}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <section id="nearby" className="relative isolate bg-sand-soft">
        <PalmShadow side="left" className="-z-10" />
        <div className="page section">
          <Heading title="Beyond the gate"><p>These places are real. Check hours, fees and access with the local tourism office before you go.</p></Heading>
          <ul className="mt-12 border-t border-sand">
            {attractions.map((a) => (
              <li key={a.name} className="grid gap-x-10 gap-y-2 border-b border-sand py-7 md:grid-cols-[1fr_1.4fr] lg:grid-cols-[1fr_1.6fr_auto] lg:items-baseline">
                <div><h3 className="title-md">{a.name}</h3><p className="mt-1">{a.kind}</p></div>
                <p>{a.text}</p>
                <a href={a.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-palm underline underline-offset-4 md:max-lg:col-start-2 lg:w-52">
                  {a.sourceName}<span className="sr-only"> page about {a.name} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction title="Plan a day out" text="Tell us what you want to try and we will check the tide, the weather and the boat." />
    </>
  );
}
