import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, UtensilsCrossed } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { hotelConfig, getWhatsAppUrl } from "@/config/hotel";
import { footerQuickLinks } from "@/config/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <footer className="border-t border-border bg-stone text-charcoal">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="relative h-32 w-32 overflow-hidden">
              <Image
                src={hotelConfig.branding.logo}
                alt={`${hotelConfig.name} logo`}
                fill
                className="object-contain mix-blend-multiply"
              />
            </div>
            <p className="font-serif text-xl text-gold-hover">
              {hotelConfig.tagline}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-base">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-charcoal/80 transition-colors hover:text-gold-hover"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Contact &amp; Location
            </h2>
            <ul className="mt-4 space-y-3 text-base text-charcoal/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover"
                  aria-hidden="true"
                />
                <span>{hotelConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold-hover"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${hotelConfig.receptionPhone}`}
                  className="transition-colors hover:text-gold-hover"
                >
                  {hotelConfig.receptionPhoneDisplay}
                </a>
              </li>
              {whatsAppUrl && (
                <li className="flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#128C7E]" />
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold-hover"
                  >
                    WhatsApp Us
                  </a>
                </li>
              )}
              <li>
                <a
                  href={hotelConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-medium text-gold-hover underline decoration-gold underline-offset-4 hover:text-charcoal"
                >
                  Get Directions on Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              In-House Dining
            </h2>
            <div className="mt-4 space-y-3 text-base text-charcoal/85">
              <div className="flex items-start gap-2.5">
                <UtensilsCrossed
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-hover"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-charcoal">
                    {hotelConfig.restaurant.name}
                  </p>
                  <p className="text-muted">
                    {hotelConfig.restaurant.type}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Indian, Continental and local cuisine served fresh for our
                guests.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted sm:flex-row sm:pr-20">
          <p>
            &copy; {currentYear} {hotelConfig.name}. All rights reserved.
          </p>
          <p>{hotelConfig.address}</p>
        </div>
      </div>
    </footer>
  );
}
