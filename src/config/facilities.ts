export interface FacilityItem {
  id: string;
  label: string;
  published: boolean;
}

export interface FacilityGroup {
  id: string;
  title: string;
  subtitle: string;
  iconName: "bed" | "utensils" | "car" | "shield";
  items: FacilityItem[];
}

export const facilityGroups: FacilityGroup[] = [
  {
    id: "rooms-amenities",
    title: "Comfortable Rooms & Modern Amenities",
    subtitle:
      "Thoughtfully appointed guest rooms designed for restful family stays.",
    iconName: "bed",
    items: [
      { id: "ac-rooms", label: "Fully air-conditioned rooms", published: true },
      {
        id: "soundproof-rooms",
        label: "Soundproofed and modernly furnished rooms",
        published: true,
      },
      { id: "wifi", label: "Free 24x7 high-speed Wi-Fi", published: true },
      { id: "smart-tv", label: "Smart LED TVs", published: true },
      { id: "tea-coffee", label: "Tea/coffee makers", published: true },
    ],
  },
  {
    id: "dining-refreshments",
    title: "Dining & Refreshments",
    subtitle:
      "Freshly prepared meals and warm hospitality at Sai Shivam – The Flavour Hub.",
    iconName: "utensils",
    items: [
      {
        id: "in-house-restaurant",
        label: "In-house multi-cuisine restaurant: Sai Shivam – The Flavour Hub",
        published: true,
      },
      {
        id: "cuisines",
        label: "Indian, Continental and local cuisine",
        published: true,
      },
      { id: "in-room-dining", label: "In-room dining", published: true },
      { id: "room-service", label: "24-hour room service", published: true },
      { id: "breakfast-buffet", label: "Breakfast buffet", published: true },
    ],
  },
  {
    id: "travel-transportation",
    title: "Travel & Transportation",
    subtitle:
      "Convenient arrival support and local travel assistance in Deoghar.",
    iconName: "car",
    items: [
      {
        id: "cab-pickup",
        label: "Cab pickup and drop-off from railway station or airport",
        published: true,
      },
      { id: "travel-desk", label: "Travel desk assistance", published: true },
      {
        id: "sightseeing",
        label: "Sightseeing and ticket-booking assistance",
        published: true,
      },
      {
        id: "parking",
        label: "Free CCTV-monitored parking",
        published: true,
      },
    ],
  },
  {
    id: "special-services-safety",
    title: "Special Services & Safety",
    subtitle:
      "Round-the-clock guest care, reliability, and peace of mind.",
    iconName: "shield",
    items: [
      { id: "front-desk", label: "24x7 front desk", published: true },
      { id: "laundry", label: "Laundry and ironing", published: true },
      { id: "doctor", label: "Doctor on call", published: true },
      { id: "power-backup", label: "100% power backup", published: true },
      {
        id: "fire-safety",
        label: "Modern fire safety equipment",
        published: true,
      },
    ],
  },
];
