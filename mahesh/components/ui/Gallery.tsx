"use client";

import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Img } from "@/components/ui/Img";

export type GalleryItem = {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
};

export function Gallery({ items, className }: { items: GalleryItem[]; className?: string }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length],
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, next, prev]);

  const [featured, ...rest] = items;

  return (
    <div className={className}>
      <div className="grid gap-3 lg:grid-cols-2">
        <button
          type="button"
          onClick={() => setActive(0)}
          className="group relative overflow-hidden rounded-xl border border-line bg-navy text-left lg:row-span-2"
        >
          <div className="aspect-[4/3] lg:aspect-[4/3.6]">
            <Img
              src={featured.src}
              alt={featured.alt}
              className="transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-base font-semibold text-white">{featured.title}</p>
            <p className="mt-1 text-[13px] text-white/75">{featured.caption}</p>
          </div>
          <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <Expand className="size-4" aria-hidden />
          </span>
        </button>

        <div className="grid gap-3 sm:grid-cols-2">
          {rest.map((item, i) => (
            <button
              key={item.title ?? i}
              type="button"
              onClick={() => setActive(i + 1)}
              className="group relative overflow-hidden rounded-xl border border-line bg-navy text-left"
            >
              <div className="aspect-[4/3]">
                <Img
                  src={item.src}
                  alt={item.alt}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                {item.caption && <p className="mt-0.5 text-[12px] text-white/75">{item.caption}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[active]?.title ?? "Image viewer"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-5" aria-hidden />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8"
              >
                <ChevronLeft className="size-6" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8"
              >
                <ChevronRight className="size-6" aria-hidden />
              </button>
            </>
          )}

          <figure className="max-h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="overflow-hidden rounded-xl">
              <Img src={items[active].src} alt={items[active].alt} className="max-h-[72vh] object-contain" />
            </div>
            <figcaption className="mt-4 text-center">
              <p className="text-sm font-semibold text-white">{items[active].title}</p>
              <p className="mt-1 text-[13px] text-white/70">{items[active].caption}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
