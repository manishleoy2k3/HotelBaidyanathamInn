export const hotelConfig = {
  name: "Hotel Baidyanatham Inn",
  tagline: "Atithi Devo Bhava – A Warm Welcome to Our Hotel!",
  shortTagline: "Atithi Devo Bhava",
  subtitle: "A Warm Welcome to Our Hotel!",
  heroDescription:
    "Experience home-like comfort and world-class hospitality at Hotel Baidyanatham Inn, Deoghar.",
  address: "Jalsar Road, Deoghar, Jharkhand, India",
  city: "Deoghar",
  state: "Jharkhand",
  country: "India",
  receptionPhone: "+919942288364",
  receptionPhoneDisplay: "+91 99422 88364",
  whatsappNumber: "919942288364",
  whatsappEnabled: true,
  whatsappDefaultMessage:
    "Hello Hotel Baidyanatham Inn, I would like to enquire about your rooms and facilities. Please share more information.",
  propertyReference:
    "https://bookingspartner.com/property/baidyanatham-inn/",
  email: process.env.NEXT_PUBLIC_HOTEL_EMAIL || "",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://hotelbaidyanathaminn.com",
  maps: {
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Baidyanatham+Inn+Jalsar+Road+Deoghar+Jharkhand+India",
    embedQuery:
      "Hotel+Baidyanatham+Inn,Jalsar+Road,Deoghar,Jharkhand,India",
  },
  restaurant: {
    name: "Sai Shivam – The Flavour Hub",
    type: "In-house restaurant",
    description:
      "Enjoy delicious Indian, Continental and local cuisine at our in-house restaurant.",
    logo: "/hotel/restaurant/restaurant.jpeg",
  },
  branding: {
    logo: "/branding/hotel-logo.jpeg",
    heroImage: "/hotel/entrance/hotel_reception.jpeg",
    lobbyImage: "/hotel/lobby/Hotel_lobby.jpeg",
    signageImage: "/hotel/signage/hotel_frontBoard.jpeg",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string | null {
  if (!hotelConfig.whatsappEnabled || !hotelConfig.whatsappNumber) {
    return null;
  }
  const cleanNumber = hotelConfig.whatsappNumber.replace(/\D/g, "");
  const message = encodeURIComponent(
    customMessage || hotelConfig.whatsappDefaultMessage
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
