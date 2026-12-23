"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { images, imageSrc, type ImageName } from "@/data/images";
import { Icon } from "./Icon";

/** Full-screen photo viewer. Returns an opener and the dialog to render once. */
export function useViewer(list: ImageName[]) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const move = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length],
  );
  const isOpen = index !== null;

  useEffect(() => {
    if (isOpen && !dialog.current?.open) dialog.current?.showModal();
  }, [isOpen]);

  const name = index === null ? null : list[index];
  const btn = "inline-flex size-12 items-center justify-center bg-ink/70 text-white transition-colors hover:bg-palm";

  const viewer = (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onClose={() => setIndex(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => { touch.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const d = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(d) > 50) move(d < 0 ? 1 : -1);
        touch.current = null;
      }}
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-ink text-white"
    >
      {name && index !== null && (
        <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
          <div className="flex items-center justify-between p-3 pl-5">
            <p>{index + 1} of {list.length}</p>
            <button type="button" className={btn} onClick={() => dialog.current?.close()}>
              <Icon name="close" /><span className="sr-only">Close photos</span>
            </button>
          </div>
          <div className="flex min-h-0 items-center justify-center md:px-20">
            <Image key={name} src={imageSrc(name)} alt={images[name].alt} width={images[name].width} height={images[name].height} className="max-h-full w-auto max-w-full object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4 p-3 md:p-5">
            <button type="button" className={btn} onClick={() => move(-1)}><Icon name="prev" /><span className="sr-only">Previous photo</span></button>
            <p aria-live="polite" className="text-center">{images[name].alt}</p>
            <button type="button" className={btn} onClick={() => move(1)}><Icon name="next" /><span className="sr-only">Next photo</span></button>
          </div>
        </div>
      )}
    </dialog>
  );
  return { open: setIndex as (i: number) => void, viewer };
}
