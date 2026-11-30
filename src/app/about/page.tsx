import type { Metadata } from "next";
import Image from "next/image";
import { hotelConfig } from "@/config/hotel";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ContactActions } from "@/components/ui/ContactActions";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${hotelConfig.name} in Deoghar — our hospitality philosophy, comfortable family rooms, and in-house restaurant ${hotelConfig.restaurant.name}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-border bg-sage-bg py-14 text-charcoal sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            About Us
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Hospitality That Feels Like Home
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-charcoal/80 sm:text-xl">
            {hotelConfig.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn className="space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-deep-green">
              Our Hospitality Philosophy
            </h2>
            <p className="text-base leading-relaxed text-charcoal/85">
              {hotelConfig.name} welcomes guests with a commitment to comfort,
              thoughtful service, and warm hospitality. Rooted in the timeless
              Indian tradition of{" "}
              <span className="font-medium text-forest">Atithi Devo Bhava</span>,
              we strive to make every guest feel at home from the moment they
              arrive.
            </p>
            <p className="text-base leading-relaxed text-charcoal/85">
              Conveniently situated on Jalsar Road in Deoghar, Jharkhand, our
              family-friendly hotel offers peaceful accommodation, modern
              amenities, and round-the-clock reception support.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
              <Image
                src={hotelConfig.branding.lobbyImage}
                alt={`Lobby at ${hotelConfig.name}`}
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn className="flex justify-center">
              <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-xl border border-gold/30 bg-white shadow-md">
                <Image
                  src={hotelConfig.restaurant.logo}
                  alt={hotelConfig.restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                {hotelConfig.restaurant.type}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-deep-green">
                {hotelConfig.restaurant.name}
              </h2>
              <p className="text-base leading-relaxed text-charcoal/85">
                {hotelConfig.restaurant.description} Our in-house dining space
                complements your stay with fresh, wholesome meals for the whole
                family.
              </p>
              <div className="pt-2">
                <ContactActions />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
