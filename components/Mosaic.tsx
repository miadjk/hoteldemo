"use client";

import { images, type ImageName } from "@/data/images";
import { Photo } from "./Photo";
import { useViewer } from "./Viewer";

type Props = {
  /** Shown on the page: one large photo first, then two or four smaller ones. */
  shown: ImageName[];
  /** Everything the viewer can page through. Defaults to the photos shown. */
  all?: ImageName[];
};

export function Mosaic({ shown, all = shown }: Props) {
  const { open, viewer } = useViewer(all);
  const [first, ...rest] = shown;
  const tile = (name: ImageName, cls: string, priority = false) => (
    <button key={name} type="button" onClick={() => open(all.indexOf(name))} className={`group relative block overflow-hidden ${cls}`}>
      <Photo name={name} priority={priority} className="size-full" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" decorative />
      <span className="sr-only">View photo: {images[name].alt}</span>
    </button>
  );
  const four = rest.length === 4;
  return (
    <div className="relative">
      <div className={`grid grid-cols-2 gap-3 md:gap-4 ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:grid-rows-2`}>
        {tile(first, "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto", true)}
        {rest.map((n) => tile(n, four ? "aspect-square" : "aspect-[4/3]"))}
      </div>
      <button type="button" onClick={() => open(0)} className="mt-4 flex min-h-12 w-full items-center justify-center border border-palm bg-background px-6 font-bold text-palm transition-colors hover:bg-palm hover:text-white lg:absolute lg:right-5 lg:bottom-5 lg:mt-0 lg:w-auto">
        See all photos
      </button>
      {viewer}
    </div>
  );
}

export function PhotoRows({ sections }: { sections: { title: string; images: ImageName[] }[] }) {
  const all = sections.flatMap((s) => s.images);
  const { open, viewer } = useViewer(all);
  return (
    <>
      {sections.map((s) => (
        <section key={s.title} className="border-t border-sand py-10 md:py-14">
          <h2 className="title-md text-center">{s.title}</h2>
          <ul className={`mt-8 grid grid-cols-2 gap-3 md:gap-4 ${s.images.length === 3 ? "md:grid-cols-3" : "lg:grid-cols-4"}`}>
            {s.images.map((n, i) => (
              <li key={n} className={s.images.length === 3 && i === 0 ? "max-md:col-span-2" : ""}>
                <button type="button" onClick={() => open(all.indexOf(n))} className="group block w-full overflow-hidden">
                  <Photo name={n} decorative imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                  <span className="sr-only">View photo: {images[n].alt}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {viewer}
    </>
  );
}
