import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { hotelConfig, getWhatsAppUrl } from "@/config/hotel";

interface ContactActionsProps {
  whatsappMessage?: string;
  variant?: "light" | "dark";
}

export function ContactActions({
  whatsappMessage,
  variant = "dark",
}: ContactActionsProps) {
  const whatsAppUrl = getWhatsAppUrl(whatsappMessage);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`tel:${hotelConfig.receptionPhone}`}
        className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-gold-hover"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Call Reception: {hotelConfig.receptionPhoneDisplay}</span>
      </a>

      {whatsAppUrl && (
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-sage bg-ivory px-6 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-sage-bg"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#128C7E]" />
          <span>WhatsApp Enquiry</span>
        </a>
      )}

      <Link
        href="/contact"
        className={
          variant === "light"
            ? "inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3 text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
            : "inline-flex items-center gap-2 rounded-full border border-sage bg-transparent px-6 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-sage-bg"
        }
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>Send Enquiry</span>
      </Link>
    </div>
  );
}
