import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  BedDouble,
  UtensilsCrossed,
  Car,
  ShieldCheck,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { hotelConfig } from "@/config/hotel";
import { facilityGroups } from "@/config/facilities";
import { galleryImages, roomPhotos } from "@/config/gallery";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ContactActions } from "@/components/ui/ContactActions";

const iconMap = {
  bed: BedDouble,
  utensils: UtensilsCrossed,
  car: Car,
  shield: ShieldCheck,
};

export default function HomePage() {
  const previewGallery = galleryImages.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex min-h-[75vh] items-center bg-deep-green text-ivory">
        <Image
          src={hotelConfig.branding.heroImage}
          alt={`${hotelConfig.name} reception and entrance`}
          fill
          priority
          className="object-cover opacity-75"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-deep-green/80 via-deep-green/40 to-deep-green/25"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight text-ivory drop-shadow-sm sm:text-6xl lg:text-7xl">
              Atithi Devo Bhava:
            </h1>
            <p className="font-serif text-2xl text-gold drop-shadow-sm sm:text-3xl lg:text-4xl">
              &mdash; A warm welcome to our hotel!
            </p>
          </div>
        </div>
      </section>

      {/* About Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-forest">
              Welcome to {hotelConfig.name}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-deep-green sm:text-4xl lg:text-5xl">
              Hospitality That Feels Like Home
            </h2>
            <p className="text-base leading-relaxed text-charcoal/85 sm:text-lg">
              At {hotelConfig.name}, every guest is welcomed in the spirit of{" "}
              <span className="font-medium text-forest">Atithi Devo Bhava</span>.
              Located on Jalsar Road in Deoghar, our family hotel is dedicated
              to providing peaceful comfort, attentive service, and a warm,
              trustworthy stay.
            </p>
            <p className="text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Whether you are visiting Deoghar with family or travelling for
              work, our team is available round the clock to ensure your stay is
              comfortable and memorable.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-base font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-deep-green"
            >
              <span>Read Our Story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
              <Image
                src={hotelConfig.branding.lobbyImage}
                alt={`Lobby and interiors at ${hotelConfig.name}`}
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
              Accommodation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-deep-green sm:text-4xl">
              Comfortable Rooms for a Relaxing Stay
            </h2>
            <p className="mt-4 text-base text-charcoal/80">
              Clean, restful, and thoughtfully furnished guest rooms designed
              for families and travellers. Contact reception for room details
              and enquiries.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roomPhotos.map((room, idx) => (
              <FadeIn key={room.id} delay={idx * 0.06}>
                <div className="group overflow-hidden rounded-lg border border-forest/10 bg-ivory">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={room.src}
                      alt={room.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              <span>View Rooms &amp; Accommodation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${hotelConfig.receptionPhone}`}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-deep-green"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Contact Reception</span>
            </a>
          </div>
        </div>
      </section>

      {/* Facilities & Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Guest Comfort
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-deep-green sm:text-4xl">
            Facilities &amp; Services
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facilityGroups.map((group, idx) => {
            const Icon = iconMap[group.iconName];
            const publishedItems = group.items.filter((i) => i.published);
            return (
              <FadeIn key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-lg border border-forest/15 bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-deep-green">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-base text-charcoal/85">
                    {publishedItems.slice(0, 4).map((item) => (
                      <li key={item.id} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-deep-green"
          >
            <span>Explore All Facilities &amp; Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* In-House Restaurant */}
      <section className="bg-deep-green py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn className="flex justify-center">
              <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-xl border border-gold/40 bg-white shadow-lg">
                <Image
                  src={hotelConfig.restaurant.logo}
                  alt={hotelConfig.restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.1} className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                {hotelConfig.restaurant.type}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                {hotelConfig.restaurant.name}
              </h2>
              <p className="text-base leading-relaxed text-ivory/85">
                {hotelConfig.restaurant.description}
              </p>
              <p className="text-sm text-ivory/75">
                Enjoy freshly prepared meals in a welcoming family setting or
                request convenient in-room dining during your stay.
              </p>
              <a
                href={`tel:${hotelConfig.receptionPhone}`}
                className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-deep-green"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About Dining</span>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
              Photo Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-deep-green sm:text-4xl">
              Inside {hotelConfig.name}
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-deep-green"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewGallery.map((img) => (
            <Link
              key={img.id}
              href="/gallery"
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-forest/10"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Location & Contact CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <FadeIn className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                Visit Us
              </p>
              <h2 className="font-serif text-3xl font-semibold text-deep-green sm:text-4xl">
                We Look Forward to Welcoming You
              </h2>
              <div className="flex items-start gap-3 text-charcoal/85">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-forest"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-deep-green">
                    {hotelConfig.name}
                  </p>
                  <p>{hotelConfig.address}</p>
                </div>
              </div>
              <ContactActions />
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="overflow-hidden rounded-lg border border-forest/15">
                <iframe
                  title={`${hotelConfig.name} Location Map`}
                  src={`https://www.google.com/maps?q=${hotelConfig.maps.embedQuery}&output=embed`}
                  className="h-72 w-full border-0 sm:h-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
