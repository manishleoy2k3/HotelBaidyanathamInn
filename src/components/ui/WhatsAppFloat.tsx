import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getWhatsAppUrl } from "@/config/hotel";

export function WhatsAppFloat() {
  const whatsAppUrl = getWhatsAppUrl();
  if (!whatsAppUrl) {
    return null;
  }

  return (
    <a
      href={whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white/80 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
