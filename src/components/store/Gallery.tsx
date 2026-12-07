"use client";

import { useRef, useState } from "react";
import { ProductImage } from "../ProductImage";

/** Swipeable photo gallery (native scroll-snap, no library). */
export function Gallery({ images, name }: { images: string[]; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const pics = images.length ? images : [""];

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }
  function go(i: number) {
    ref.current?.scrollTo({ left: i * (ref.current?.clientWidth ?? 0), behavior: "smooth" });
  }

  return (
    <div>
      <div className="relative -mx-4 sm:mx-0">
        <div
          ref={ref}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto sm:rounded-[20px]"
          aria-roledescription="carousel"
          aria-label={`${name} photos`}
        >
          {pics.map((src, i) => (
            <div key={i} className="relative aspect-square w-full shrink-0 snap-center bg-petal sm:aspect-[4/5]" aria-label={`Photo ${i + 1} of ${pics.length}`}>
              <ProductImage src={src} alt={i === 0 ? name : `${name}, photo ${i + 1}`} sizes="(min-width: 1024px) 560px, 100vw" priority={i === 0} />
            </div>
          ))}
        </div>
        {pics.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {pics.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? "w-5 bg-jasmine" : "w-2 bg-jasmine/60"}`}
              />
            ))}
          </div>
        )}
      </div>
      {pics.length > 1 && (
        <div className="mt-3 hidden gap-2 sm:flex">
          {pics.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`relative h-20 w-16 overflow-hidden rounded-xl ring-2 transition ${i === index ? "ring-leaf" : "ring-transparent opacity-70 hover:opacity-100"}`}
            >
              <ProductImage src={src} alt="" sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
