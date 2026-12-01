"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryImage } from "@/config/gallery";

interface HeroCarouselProps {
  images: GalleryImage[];
  intervalMs?: number;
}

export function HeroCarousel({
  images,
  intervalMs = 4000,
}: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const total = images.length;

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(nextSlide, intervalMs);
    return () => clearInterval(timer);
  }, [total, intervalMs, nextSlide]);

  if (total === 0) return null;

  return (
    <section
      className="relative flex min-h-[75dvh] w-full cursor-pointer select-none items-center overflow-hidden bg-stone text-white sm:min-h-[85vh]"
      onClick={nextSlide}
      aria-roledescription="carousel"
      aria-label="Hotel showcase"
    >
      {images.map((image, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={idx === 0}
              className={
                image.category === "Restaurant"
                  ? "object-contain p-4 sm:p-8"
                  : `object-cover transition-transform duration-[4500ms] ease-out ${
                      isActive ? "scale-105" : "scale-100"
                    }`
              }
            />
          </div>
        );
      })}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/30 to-charcoal/15"
        aria-hidden="true"
      />

      <div className="pointer-events-none relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-ivory drop-shadow-sm sm:text-6xl lg:text-7xl">
            Atithi Devo Bhava:
          </h1>
          <p className="font-serif text-2xl text-gold drop-shadow-sm sm:text-3xl lg:text-4xl">
            &mdash; A warm welcome to our hotel!
          </p>
        </div>
      </div>

      {total > 1 && (
        <>
          <div
            className="absolute bottom-6 left-4 z-10 flex items-center gap-1.5 sm:bottom-7 sm:left-8"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((image, idx) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Show ${image.title}`}
                aria-current={idx === currentIndex ? "true" : undefined}
                className={`h-0.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold ${
                  idx === currentIndex
                    ? "w-8 bg-gold"
                    : "w-3 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          <div
            className="absolute bottom-5 right-4 z-10 flex items-center gap-2 sm:bottom-6 sm:right-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous image"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-charcoal shadow-md transition hover:scale-105 hover:bg-gold-hover focus:outline-none focus:ring-2 focus:ring-ivory"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next image"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-charcoal shadow-md transition hover:scale-105 hover:bg-gold-hover focus:outline-none focus:ring-2 focus:ring-ivory"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
