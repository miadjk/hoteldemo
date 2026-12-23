import type { ImageName } from "./images";

export type Room = {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  weekday: number;
  weekend: number;
  capacity: string;
  bed: string;
  size: string;
  view: string;
  inclusions: string[];
  amenities: { title: string; items: string[] }[];
  images: [ImageName, ImageName, ImageName];
  featured?: boolean;
};

/** SAMPLE rooms and rates in Philippine pesos, invented for this concept. */
export const rooms: Room[] = [
  {
    slug: "amihan-garden-room",
    name: "Amihan Garden Room",
    tagline: "A cool, quiet room for two, set back among the palms.",
    description: [
      "Named for the northeast wind, Amihan is the simplest room on the property and the one furthest from the pool. Mornings here start with birds rather than splashing.",
      "The bed faces the garden, and there is a small table by the window for coffee, a book, or an hour of work you promised to finish.",
    ],
    weekday: 3400,
    weekend: 3900,
    capacity: "2 guests",
    bed: "1 queen bed",
    size: "24 sqm",
    view: "Garden",
    inclusions: ["Breakfast for 2", "Pool and beach access", "Wi-Fi"],
    amenities: [
      { title: "Sleep", items: ["Queen bed", "Blackout curtains", "Air conditioning"] },
      { title: "Bathroom", items: ["Hot and cold shower", "Bath towels", "Soap and shampoo"] },
      { title: "In the room", items: ["Writing table", "Electric kettle", "Mini refrigerator"] },
    ],
    images: ["room-garden-1", "room-garden-2", "room-garden-3"],
  },
  {
    slug: "bulan-pool-room",
    name: "Bulan Pool Room",
    tagline: "Two beds, a few steps from the water.",
    description: [
      "Bulan means moon, and this is the room for people who swim after dinner. The pool is just outside, close enough to walk back barefoot.",
      "Two double beds make it an easy pick for friends sharing, or for parents with a child who sleeps like a starfish.",
    ],
    weekday: 4600,
    weekend: 5200,
    capacity: "3 guests",
    bed: "2 double beds",
    size: "30 sqm",
    view: "Pool",
    inclusions: ["Breakfast for 3", "Pool towels", "Wi-Fi"],
    amenities: [
      { title: "Sleep", items: ["Two double beds", "Reading lamps", "Air conditioning"] },
      { title: "Bathroom", items: ["Hot and cold shower", "Bath and pool towels", "Hair dryer"] },
      { title: "In the room", items: ["Television", "Electric kettle", "Mini refrigerator"] },
    ],
    images: ["room-pool-1", "room-pool-2", "room-pool-3"],
  },
  {
    slug: "habagat-family-room",
    name: "Habagat Family Room",
    tagline: "Space for five, plus everything they packed.",
    description: [
      "Habagat is the southwest wind, the one that arrives with company. Two double beds sit side by side under a canopy, with a daybed for whoever loses the coin toss.",
      "There is a sitting corner for card games when it rains, and floor space for the bags, the floaties and the cooler.",
    ],
    weekday: 6200,
    weekend: 6900,
    capacity: "5 guests",
    bed: "2 double beds, 1 daybed",
    size: "42 sqm",
    view: "Garden and pool",
    inclusions: ["Breakfast for 5", "One kids' activity per child", "Wi-Fi"],
    amenities: [
      { title: "Sleep", items: ["Two double beds", "Daybed", "Air conditioning"] },
      { title: "Bathroom", items: ["Hot and cold shower", "Step stool for children", "Bath towels"] },
      { title: "In the room", items: ["Sitting corner", "Television", "Full-size refrigerator"] },
    ],
    images: ["room-family-1", "room-family-2", "room-family-3"],
    featured: true,
  },
  {
    slug: "dagat-beach-villa",
    name: "Dagat Beach Villa",
    tagline: "The closest you can sleep to the sea.",
    description: [
      "Dagat is simply the word for sea. The villa stands on its own at the front of the property, with a deck that looks straight out to the water.",
      "It suits a honeymoon, a big birthday, or anyone who wants to hear waves and nothing else. Breakfast can be brought to the deck if you message us the night before.",
    ],
    weekday: 9800,
    weekend: 11200,
    capacity: "4 guests",
    bed: "1 king bed, 1 sofa bed",
    size: "58 sqm",
    view: "Sea",
    inclusions: ["Breakfast for 4", "Private deck", "One hour of kayak use", "Wi-Fi"],
    amenities: [
      { title: "Sleep", items: ["King bed", "Sofa bed", "Air conditioning and ceiling fan"] },
      { title: "Bathroom", items: ["Rain shower", "Bathrobes", "Hair dryer"] },
      { title: "In the villa", items: ["Private deck", "Coffee press and local beans", "Mini refrigerator"] },
    ],
    images: ["room-villa-1", "room-villa-2", "room-villa-3"],
    featured: true,
  },
];
