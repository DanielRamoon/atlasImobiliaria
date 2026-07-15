"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  images: string[];
  title: string;
};

export function PropertyGallery({ images, title }: Props) {
  const photos = images.length > 0 ? images : [];
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (photos.length === 0) return null;

  const current = photos[active] ?? photos[0];

  function go(delta: number) {
    setActive((prev) => (prev + delta + photos.length) % photos.length);
  }

  return (
    <>
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-mist"
        >
          <Image
            src={current}
            alt={`${title} — foto ${active + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 right-3 bg-ink/80 px-2.5 py-1 text-xs text-white">
            {active + 1} / {photos.length}
          </span>
        </button>

        {photos.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {photos.map((url, index) => (
              <button
                key={`${url}-${index}`}
                type="button"
                onClick={() => setActive(index)}
                className={`relative h-16 w-24 shrink-0 overflow-hidden border transition ${
                  index === active ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={url}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galeria de fotos"
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            className="absolute right-5 top-5 text-sm tracking-wide text-white/80 hover:text-white"
          >
            Fechar
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 px-3 py-2 text-2xl text-white/80 hover:text-white md:left-6"
                aria-label="Foto anterior"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-2 text-2xl text-white/80 hover:text-white md:right-6"
                aria-label="Próxima foto"
              >
                ›
              </button>
            </>
          )}

          <div className="relative h-[70vh] w-full max-w-5xl">
            <Image
              src={current}
              alt={`${title} — foto ampliada ${active + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
