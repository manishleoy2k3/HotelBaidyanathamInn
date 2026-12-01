"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  galleryImages,
  type GalleryCategory,
  type GalleryImage,
} from "@/config/gallery";
import { cn } from "@/lib/utils";

const categories: GalleryCategory[] = [
  "All",
  "Entrance & Signage",
  "Rooms",
  "Lobby & Interiors",
  "Restaurant",
];

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredImages: GalleryImage[] =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const availableCategories = categories.filter(
    (cat) =>
      cat === "All" || galleryImages.some((img) => img.category === cat)
  );

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeImage =
    activeIndex !== null ? filteredImages[activeIndex] ?? null : null;

  return (
    <div>
      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Gallery Categories"
        className="flex flex-wrap gap-2"
      >
        {availableCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => {
              setSelectedCategory(cat);
              setActiveIndex(null);
            }}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              selectedCategory === cat
                ? "bg-gold text-charcoal font-semibold"
                : "border border-forest/20 bg-white text-charcoal hover:border-forest/50"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredImages.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-forest/10 bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent p-4 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <p className="text-xs uppercase tracking-wider text-gold">
                {img.category}
              </p>
              <p className="font-serif text-lg">{img.title}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 rounded-full bg-forest/80 p-2.5 text-ivory hover:bg-gold hover:text-deep-green"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous image"
            className="absolute left-3 z-10 rounded-full bg-forest/80 p-2.5 text-ivory hover:bg-gold hover:text-deep-green sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div className="relative max-h-[82vh] w-full max-w-4xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-3 text-center text-ivory">
              <p className="font-serif text-xl text-gold">
                {activeImage.title}
              </p>
              <p className="text-xs text-ivory/75">{activeImage.alt}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-3 z-10 rounded-full bg-forest/80 p-2.5 text-ivory hover:bg-gold hover:text-deep-green sm:right-6"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
