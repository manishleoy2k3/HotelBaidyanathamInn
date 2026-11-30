import type { Metadata } from "next";
import { BedDouble, UtensilsCrossed, Car, ShieldCheck, Check } from "lucide-react";
import { hotelConfig } from "@/config/hotel";
import { facilityGroups } from "@/config/facilities";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ContactActions } from "@/components/ui/ContactActions";

export const metadata: Metadata = {
  title: "Facilities & Services",
  description: `Explore guest facilities and services at ${hotelConfig.name}, Deoghar — rooms, dining at ${hotelConfig.restaurant.name}, travel assistance, and 24x7 reception.`,
  alternates: { canonical: "/facilities" },
};

const iconMap = {
  bed: BedDouble,
  utensils: UtensilsCrossed,
  car: Car,
  shield: ShieldCheck,
};

export default function FacilitiesPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-border bg-sage-bg py-14 text-charcoal sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Guest Experience
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Facilities &amp; Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-charcoal/80 sm:text-xl">
            Designed around family comfort, convenience, and attentive care
            throughout your stay.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {facilityGroups.map((group, idx) => {
            const Icon = iconMap[group.iconName];
            const publishedItems = group.items.filter((i) => i.published);
            return (
              <FadeIn key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-lg border border-forest/15 bg-white p-8 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-deep-green sm:text-3xl">
                        {group.title}
                      </h2>
                      <p className="mt-1 text-base text-charcoal/75">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3 border-t border-forest/10 pt-6">
                    {publishedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start gap-3 text-base text-charcoal/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn className="mt-14 rounded-lg bg-deep-green p-8 text-center text-ivory sm:p-10">
          <h2 className="font-serif text-3xl font-semibold">
            Need Travel or Stay Assistance?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ivory/80 sm:text-base">
            Reach out to our 24x7 front desk for cab arrangements, dining
            enquiries, or any special requests.
          </p>
          <div className="mt-6 flex justify-center">
            <ContactActions variant="light" />
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
