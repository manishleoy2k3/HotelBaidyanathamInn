import type { Metadata } from "next";
import Image from "next/image";
import { hotelConfig } from "@/config/hotel";
import { roomPhotos } from "@/config/gallery";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ContactActions } from "@/components/ui/ContactActions";

export const metadata: Metadata = {
  title: "Rooms & Accommodation",
  description: `View guest rooms at ${hotelConfig.name}, Deoghar. Contact reception directly for room enquiries and availability.`,
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-border bg-sage-bg py-14 text-charcoal sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Accommodation
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Comfortable Rooms for a Relaxing Stay
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-charcoal/80 sm:text-xl">
            Clean, peaceful, and well-furnished rooms designed for a restful
            family stay in Deoghar. Please contact our reception team for room
            enquiries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {roomPhotos.map((room, idx) => (
            <FadeIn key={room.id} delay={idx * 0.06}>
              <div className="overflow-hidden rounded-lg border border-forest/15 bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={room.src}
                    alt={room.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-serif text-2xl font-semibold text-deep-green">
                    Guest Accommodation
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    Thoughtfully maintained for comfort and convenience. Contact
                    reception for current room details and enquiries.
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-14 rounded-lg border border-gold/40 bg-white p-8 text-center sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-deep-green">
            Enquire About Rooms
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-charcoal/80">
            Our reception desk is available 24x7 to assist you with room
            information and stay enquiries.
          </p>
          <div className="mt-6 flex justify-center">
            <ContactActions />
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
