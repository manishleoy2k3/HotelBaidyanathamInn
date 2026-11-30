export type GalleryCategory =
  | "All"
  | "Entrance & Signage"
  | "Rooms"
  | "Lobby & Interiors"
  | "Restaurant";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "reception",
    src: "/hotel/entrance/hotel_reception.jpeg",
    alt: "Reception desk and welcoming entrance at Hotel Baidyanatham Inn, Deoghar",
    title: "Hotel Reception & Entrance",
    category: "Entrance & Signage",
  },
  {
    id: "front-board",
    src: "/hotel/signage/hotel_frontBoard.jpeg",
    alt: "Hotel Baidyanatham Inn front signage board at Jalsar Road, Deoghar",
    title: "Hotel Front Signage",
    category: "Entrance & Signage",
  },
  {
    id: "lobby",
    src: "/hotel/lobby/Hotel_lobby.jpeg",
    alt: "Spacious lobby and interior seating at Hotel Baidyanatham Inn",
    title: "Lobby & Interiors",
    category: "Lobby & Interiors",
  },
  {
    id: "room-1",
    src: "/hotel/rooms/hotel_room1.jpeg",
    alt: "Comfortable guest room interior at Hotel Baidyanatham Inn",
    title: "Guest Room",
    category: "Rooms",
  },
  {
    id: "room-2",
    src: "/hotel/rooms/hotel_room2.jpeg",
    alt: "Well-furnished guest accommodation at Hotel Baidyanatham Inn",
    title: "Guest Room",
    category: "Rooms",
  },
  {
    id: "room-3",
    src: "/hotel/rooms/hotel_room3.jpeg",
    alt: "Modern guest room with warm lighting at Hotel Baidyanatham Inn",
    title: "Guest Room",
    category: "Rooms",
  },
  {
    id: "room-4",
    src: "/hotel/rooms/hotel_room4.jpeg",
    alt: "Relaxing family-friendly guest room at Hotel Baidyanatham Inn",
    title: "Guest Room",
    category: "Rooms",
  },
  {
    id: "restaurant-logo",
    src: "/hotel/restaurant/restaurant.jpeg",
    alt: "Sai Shivam – The Flavour Hub, in-house restaurant at Hotel Baidyanatham Inn",
    title: "Sai Shivam – The Flavour Hub",
    category: "Restaurant",
  },
];

export const roomPhotos = galleryImages.filter(
  (img) => img.category === "Rooms"
);
