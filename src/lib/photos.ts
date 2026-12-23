export type PhotoCategory = "aerial" | "outdoor" | "interiors" | "lifestyle";

export type EstatePhoto = {
  src: string;
  alt: string;
  caption: string;
  category: PhotoCategory;
  span: string;
};

export const PHOTOS: EstatePhoto[] = [
  {
    src: "/photos/hero-drone-estate.jpg",
    alt: "Drone view of Casa Mareas with the walled oceanfront patio, lawn, pergola, and Sea of Cortez beach",
    caption: "Casa Mareas from above, with the walled oceanfront patio and beach",
    category: "aerial",
    span: "span-7",
  },
  {
    src: "/photos/aerial-ocean-front.jpg",
    alt: "Aerial view from the turquoise Sea of Cortez toward Casa Mareas on Playa Encanto",
    caption: "Looking in from the Sea of Cortez toward the estate",
    category: "aerial",
    span: "span-5",
  },
  {
    src: "/photos/aerial-house-casita.jpg",
    alt: "Aerial architectural view of the Casa Mareas main house and casita with the ocean behind",
    caption: "Main house and casita, with the ocean beyond",
    category: "aerial",
    span: "span-6",
  },
  {
    src: "/photos/playa-encanto-coast.jpg",
    alt: "Sweeping aerial of the quiet turquoise coastline at Playa Encanto",
    caption: "The wide, quiet coastline of Playa Encanto",
    category: "aerial",
    span: "span-6",
  },
  {
    src: "/photos/lifestyle-yoga-lawn.jpg",
    alt: "Morning yoga on the beachfront lawn at Casa Mareas",
    caption: "Morning yoga on the beachfront lawn",
    category: "lifestyle",
    span: "span-7",
  },
  {
    src: "/photos/lifestyle-patio-margaritas-sunset.jpg",
    alt: "Guests with margaritas on the beachfront patio at sunset",
    caption: "Beachfront patio margaritas at sunset",
    category: "lifestyle",
    span: "span-5",
  },
  {
    src: "/photos/lifestyle-patio-sunset-lounge.jpg",
    alt: "Styled lounge chairs and margaritas on the beachfront patio at Casa Mareas",
    caption: "Beachfront patio sunset lounge",
    category: "lifestyle",
    span: "span-6",
  },
  {
    src: "/photos/lifestyle-sunset-dinner.jpg",
    alt: "Sunset al-fresco dinner on the oceanfront terrace at Casa Mareas",
    caption: "Sunset dinner on the oceanfront terrace",
    category: "lifestyle",
    span: "span-6",
  },
  {
    src: "/photos/lifestyle-swim-spa-golden-hour.jpg",
    alt: "Golden-hour relaxation at the swim spa on the Casa Mareas patio",
    caption: "Golden-hour swim spa",
    category: "lifestyle",
    span: "span-7",
  },
  {
    src: "/photos/lifestyle-morning-coffee.jpg",
    alt: "Ocean-view morning coffee in the open living area at Casa Mareas",
    caption: "Ocean-view morning coffee",
    category: "lifestyle",
    span: "span-5",
  },
  {
    src: "/photos/terrace-pergola-ocean.jpg",
    alt: "Oceanfront terrace and covered pergola looking out over the Sea of Cortez",
    caption: "Oceanfront terrace and covered pergola",
    category: "outdoor",
    span: "span-7",
  },
  {
    src: "/photos/patio-stairs-ocean.jpg",
    alt: "Beachfront patio walkway, upper-deck stairs, pergola, and ocean view",
    caption: "Patio walkway, upper-deck stairs, and open water",
    category: "outdoor",
    span: "span-5",
  },
  {
    src: "/photos/coastal-entrance-palm.jpg",
    alt: "Modern coastal entrance of Casa Mareas with a palm tree",
    caption: "The coastal entrance and palm court",
    category: "outdoor",
    span: "span-4",
  },
  {
    src: "/photos/kitchen-dining-ocean.jpg",
    alt: "Open kitchen, island, living area, and ocean-view dining room looking out to the beach",
    caption: "Open kitchen and ocean-view dining",
    category: "interiors",
    span: "span-8",
  },
  {
    src: "/photos/living-room-gathering.jpg",
    alt: "Open living room with a large sectional and kitchen for group gatherings",
    caption: "Living room and kitchen for gathering",
    category: "interiors",
    span: "span-6",
  },
  {
    src: "/photos/primary-suite-ocean.jpg",
    alt: "Ocean-view primary bedroom suite at Casa Mareas",
    caption: "Ocean-view primary suite",
    category: "interiors",
    span: "span-6",
  },
];
