"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { hotelConfig, getWhatsAppUrl } from "@/config/hotel";
import { primaryNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-stone/95 text-charcoal backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-md bg-white">
            <Image
              src={hotelConfig.branding.logo}
              alt={`${hotelConfig.name} logo`}
              fill
              className="object-contain p-0.5"
              priority
            />
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {primaryNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-base font-medium tracking-wide transition-colors hover:text-gold-hover lg:text-[17px]",
                  active ? "font-semibold text-gold-hover" : "text-charcoal"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={`tel:${hotelConfig.receptionPhone}`}
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-deep-green"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Reception</span>
          </a>
          {whatsAppUrl && (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-deep-green transition-colors hover:bg-gold/90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${hotelConfig.receptionPhone}`}
            aria-label="Call Reception"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
          {whatsAppUrl && (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Us"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-deep-green"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="rounded-md p-2 text-charcoal hover:bg-charcoal/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-gold/20 bg-deep-green px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {primaryNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-lg transition-colors",
                    active
                      ? "bg-forest text-gold font-medium"
                      : "text-ivory/90 hover:bg-forest/60 hover:text-gold"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={`tel:${hotelConfig.receptionPhone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-5 py-3 text-sm font-semibold text-gold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Reception: {hotelConfig.receptionPhoneDisplay}</span>
              </a>
              {whatsAppUrl && (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-deep-green"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
