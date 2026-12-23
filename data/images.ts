/** One entry per file in /public/images. Dimensions match the files on disk. */
const wide = { width: 1920, height: 1080 };
const card = { width: 1000, height: 750 };

export const images = {
  "hero-beach": { ...wide, alt: "Coconut palms leaning over a white sand beach, with driftwood logs in front of a calm blue sea" },
  "resort-exterior": { ...wide, alt: "Two garden cottages with thatched roofs behind tall coconut palms" },
  pool: { ...wide, alt: "Wide blue swimming pool edged in stone, with thatched cottages and palms behind it" },
  sunset: { ...wide, alt: "Outrigger boat in silhouette on a sea turned orange by the sunset" },
  "room-garden-1": { ...card, alt: "Bed with fringed cushions beside a woven lamp and a window full of palm leaves" },
  "room-garden-2": { ...card, alt: "Bed next to wide windows that look into a palm garden" },
  "room-garden-3": { ...card, alt: "Couple sitting on the edge of a bed, looking out at the trees" },
  "room-pool-1": { ...card, alt: "Bright room with red cushions on the beds and glass doors to the outside" },
  "room-pool-2": { ...card, alt: "Two beds against a wood-paneled wall with woven hanging lamps" },
  "room-pool-3": { ...card, alt: "Small balcony with a coffee cup on a round table, facing palm trees at sunset" },
  "room-family-1": { ...card, alt: "Large room with two canopy beds, a writing desk and a patterned bench" },
  "room-family-2": { ...card, alt: "Two beds side by side under a white canopy and a ceiling fan" },
  "room-family-3": { ...card, alt: "Sitting corner with a wooden table and daybed, open to a green garden" },
  "room-villa-1": { ...card, alt: "Living room with a leather sofa, open to a wooden deck and the sea" },
  "room-villa-2": { ...card, alt: "Bedroom at dusk with glass walls facing a beach" },
  "room-villa-3": { ...card, alt: "Wooden deck with wicker chairs above clear turquoise water" },
  restaurant: { ...card, alt: "White tables under a thatched roof, open to the sand" },
  "filipino-food": { ...card, alt: "Boodle fight spread of rice, shrimp, vegetables and noodles on banana leaves" },
  seafood: { ...card, alt: "Squid and shellfish turned with tongs on a small charcoal grill" },
  bar: { ...card, alt: "Hand holding a fresh green coconut with a straw under palm trees" },
  surfing: { ...card, alt: "Surfer walking along the edge of the water with a board under one arm" },
  "island-hopping": { ...card, alt: "White outrigger boats seen from above, moored in clear turquoise water beside a sandy beach" },
  spa: { ...card, alt: "Massage oil, rolled towels and a wooden brush on a tray" },
  kids: { ...card, alt: "Three children digging in the sand beside the sea" },
  wedding: { ...card, alt: "Wooden chairs and a white draped arch set for a wedding on the sand" },
  birthday: { ...card, alt: "Outdoor birthday setup with balloons, a cake and potted plants" },
  outing: { ...card, alt: "Long dinner table by the sea at dusk, with lights wrapped around the palms" },
} satisfies Record<string, { width: number; height: number; alt: string }>;

export type ImageName = keyof typeof images;

/** Next.js does not add basePath to image paths, so it is added here. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const imageSrc = (name: ImageName) => `${basePath}/images/${name}.webp`;
