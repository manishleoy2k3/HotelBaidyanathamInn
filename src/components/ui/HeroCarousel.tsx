"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
      className="relative flex min-h-[75vh] cursor-pointer select-none items-center overflow-hidden bg-deep-green text-ivory"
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
            {/* Blurred ambient fill so mixed aspect-ratio photos have no harsh bars */}
            <Image
              src={image.src}
              alt=""
              fill
              aria-hidden="true"
              className="scale-110 object-cover opacity-30 blur-xl"
            />
            {/* Full uncropped image */}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={idx === 0}
              className="object-contain opacity-85"
            />
          </div>
        );
      })}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-green/80 via-deep-green/40 to-deep-green/25"
        aria-hidden="true"
      />

      <div className="pointer-events-none relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight text-ivory drop-shadow-sm sm:text-6xl lg:text-7xl">
            Atithi Devo Bhava:
          </h1>
          <p className="font-serif text-2xl text-gold drop-shadow-sm sm:text-3xl lg:text-4xl">
            &mdash; A warm welcome to our hotel!
          </p>
        </div>
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-deep-green/50 p-2 text-ivory/90 backdrop-blur-sm transition hover:bg-deep-green/80 hover:text-ivory focus:outline-none focus:ring-2 focus:ring-gold sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-deep-green/50 p-2 text-ivory/90 backdrop-blur-sm transition hover:bg-deep-green/80 hover:text-ivory focus:outline-none focus:ring-2 focus:ring-gold sm:right-6"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-deep-green/50 px-3 py-1.5 backdrop-blur-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((image, idx) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Show ${image.title}`}
                aria-current={idx === currentIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-gold ${
                  idx === currentIndex
                    ? "w-6 bg-gold"
                    : "w-2 bg-ivory/60 hover:bg-ivory"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
