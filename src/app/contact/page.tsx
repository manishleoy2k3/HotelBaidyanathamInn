import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MapPin, Mail, ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { hotelConfig, getWhatsAppUrl } from "@/config/hotel";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: `Contact ${hotelConfig.name} at ${hotelConfig.address}. Call reception at ${hotelConfig.receptionPhoneDisplay} or get Google Maps directions.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-sage-bg py-14 text-charcoal sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Contact &amp; Location
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            We Look Forward to Welcoming You
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-charcoal/80 sm:text-xl">
            Reach out to our reception desk for room enquiries, travel
            assistance, or directions to the hotel.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Details */}
          <div className="space-y-8 lg:col-span-2">
            <div className="rounded-lg border border-forest/15 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-deep-green">
                {hotelConfig.name}
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-charcoal/85">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{hotelConfig.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone
                    className="h-5 w-5 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${hotelConfig.receptionPhone}`}
                    className="font-semibold text-deep-green hover:text-forest"
                  >
                    {hotelConfig.receptionPhoneDisplay}
                  </a>
                </li>
                {hotelConfig.email && (
                  <li className="flex items-center gap-3">
                    <Mail
                      className="h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${hotelConfig.email}`}
                      className="hover:text-forest"
                    >
                      {hotelConfig.email}
                    </a>
                  </li>
                )}
                {whatsAppUrl && (
                  <li className="pt-1">
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-gold-hover"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-charcoal" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </li>
                )}
              </ul>

              <div className="mt-6 border-t border-forest/10 pt-5">
                <a
                  href={hotelConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-deep-green"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-forest/15 bg-white">
              <div className="relative aspect-[4/3]">
                <Image
                  src={hotelConfig.branding.signageImage}
                  alt={`${hotelConfig.name} front signage at ${hotelConfig.address}`}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="p-3 text-center text-xs text-charcoal/75">
                {hotelConfig.name} — {hotelConfig.address}
              </p>
            </div>
          </div>

          {/* Enquiry Form & Map */}
          <div className="space-y-8 lg:col-span-3">
            <div className="rounded-lg border border-forest/15 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-deep-green">
                Send an Enquiry
              </h2>
              <p className="mt-1 text-sm text-charcoal/75">
                Fill in your details below and our reception team will respond
                as soon as possible.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-forest/15 bg-white">
              <iframe
                title={`${hotelConfig.name} Google Map`}
                src={`https://www.google.com/maps?q=${hotelConfig.maps.embedQuery}&output=embed`}
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
