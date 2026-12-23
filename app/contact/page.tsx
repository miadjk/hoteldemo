import { CallToAction } from "@/components/CallToAction";
import { Icon, type IconName } from "@/components/Icon";
import { Heading, PageIntro } from "@/components/Section";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/data/seo";
import { contact } from "@/data/site";

export const metadata = pageMeta("Location and contact", "Find Mati City on the map, see how to get here from Davao City, and read answers to common questions.", "/contact/", "resort-exterior");

const ways: { icon: IconName; title: string; label: string; href: string; external?: boolean }[] = [
  { icon: "message", title: "Messenger", label: contact.messenger.label, href: contact.messenger.href, external: true },
  { icon: "phone", title: "Phone", label: contact.phone.label, href: contact.phone.href },
  { icon: "mail", title: "Email", label: contact.email.label, href: contact.email.href },
];

const directions = [
  { title: "By air", text: "Fly to Francisco Bangoy International Airport in Davao City, then continue to Mati by road." },
  { title: "By bus", text: "Buses to Mati leave from the Ecoland terminal in Davao City. Ask the terminal for the current schedule and fare." },
  { title: "By car", text: "Set your map app to Mati City. As you come in through Badas, stop at the Sleeping Dinosaur view deck." },
];

export default function Contact() {
  return (
    <>
      <PageIntro title="Find us in Mati"><p>{contact.address}</p><p>{contact.hours}</p></PageIntro>
      <div className="page">
        <ul className="grid border-t border-sand md:grid-cols-3">
          {ways.map((w) => (
            <li key={w.title} className="border-b border-sand md:not-last:border-r">
              <a href={w.href} {...(w.external && { target: "_blank", rel: "noopener noreferrer" })} className="flex h-full items-center gap-4 px-4 py-6 transition-colors hover:bg-sand-soft md:flex-col md:py-10 md:text-center">
                <Icon name={w.icon} className="size-8 text-ocean" />
                <span className="min-w-0"><span className="block font-serif text-2xl font-medium">{w.title}</span><span className="block break-words text-palm underline underline-offset-4">{w.label}</span></span>
                {w.external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center">{contact.note}</p>
      </div>

      <section id="directions" className="page section grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:order-2 lg:col-span-5">
          <h2 className="title-lg">Getting here</h2>
          <ul className="mt-6 divide-y divide-sand border-y border-sand">
            {directions.map((d) => <li key={d.title} className="py-5"><h3 className="text-2xl">{d.title}</h3><p className="mt-1">{d.text}</p></li>)}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <iframe
            title="Google Map of Mati City, Davao Oriental"
            src="https://www.google.com/maps?q=Mati+City,+Davao+Oriental,+Philippines&z=12&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-square w-full border border-sand bg-sand-soft sm:aspect-[4/3]"
          />
          <a href="https://www.google.com/maps/search/?api=1&query=Mati+City,+Davao+Oriental,+Philippines" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-palm underline underline-offset-4">
            <Icon name="pin" className="size-5" />Open Mati City in Google Maps<span className="sr-only"> (new tab)</span>
          </a>
        </div>
      </section>

      <section id="faq" className="page pb-16 md:pb-24 lg:pb-32">
        <Heading title="Before you ask" />
        <div className="mx-auto mt-10 max-w-3xl border-t border-sand">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-sand">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 font-serif text-2xl leading-tight font-medium">
                {f.q}<Icon name="plus" className="size-6 text-palm transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-prose pb-6">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CallToAction title="Still have a question?" text="Message, call or email. Whichever is easiest for you." />
    </>
  );
}
