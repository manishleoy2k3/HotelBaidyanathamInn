import type { Metadata } from "next";
import { hotelConfig } from "@/config/hotel";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Browse photographs of ${hotelConfig.name} in Deoghar — reception, lobby, guest rooms, signage, and in-house restaurant ${hotelConfig.restaurant.name}.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-border bg-sage-bg py-14 text-charcoal sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Photo Gallery
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Inside {hotelConfig.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-charcoal/80 sm:text-xl">
            Explore our reception, lobby, guest rooms, and in-house restaurant
            branding.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <GalleryClient />
      </section>
    </div>
  );
}
