"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { carousel } from "@/data/activities";
import { Icon } from "./Icon";
import { Photo } from "./Photo";

export function Carousel() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.clientWidth + 24), behavior: reduce ? "auto" : "smooth" });
  };

  const btn = "inline-flex size-12 items-center justify-center border border-palm text-palm transition-colors hover:bg-palm hover:text-white aria-disabled:border-sand aria-disabled:text-ink/40 aria-disabled:hover:bg-transparent";

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Activities">
      <ul ref={track} className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 py-2 md:scroll-px-8 md:px-8 min-[80rem]:scroll-px-[calc((100vw-80rem)/2+2rem)] min-[80rem]:px-[calc((100vw-80rem)/2+2rem)]">
        {carousel.map((c) => (
          <li key={c.title} className="w-[80vw] max-w-sm shrink-0 snap-start md:w-[44vw] md:max-w-md">
            <Link href={c.href} className="group block">
              <Photo name={c.image} className="aspect-[4/5]" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" decorative />
              <h3 className="title-md mt-5">{c.title}</h3>
              <p className="mt-1.5">{c.text}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" className={btn} aria-disabled={edge.start} onClick={() => move(-1)}>
          <Icon name="prev" /><span className="sr-only">Previous activities</span>
        </button>
        <button type="button" className={btn} aria-disabled={edge.end} onClick={() => move(1)}>
          <Icon name="next" /><span className="sr-only">Next activities</span>
        </button>
      </div>
    </div>
  );
}
