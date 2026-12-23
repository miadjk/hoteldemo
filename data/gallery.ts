import type { ImageName } from "./images";

export const gallerySections: { title: string; images: ImageName[] }[] = [
  { title: "The property", images: ["resort-exterior", "pool", "hero-beach", "sunset"] },
  { title: "Rooms", images: ["room-villa-1", "room-family-1", "room-pool-1", "room-garden-1"] },
  { title: "At the table", images: ["filipino-food", "seafood", "restaurant", "bar"] },
  { title: "Out and about", images: ["surfing", "island-hopping", "kids", "spa"] },
  { title: "Celebrations", images: ["wedding", "birthday", "outing"] },
];

/** The first five fill the mosaic. The viewer shows every photo. */
export const mosaic: ImageName[] = ["hero-beach", "pool", "room-villa-1", "seafood", "surfing"];
