export type MapPin = { id: string; name: string; text: string; x: number; y: number; href: string; link: string };

/** Positions are percentages of the illustrated map (1000 x 620). The layout is fictional. */
export const mapPins: MapPin[] = [
  { id: "garden", name: "Garden Rooms", text: "The quiet end of the property, shaded by coconut palms.", x: 21, y: 25, href: "/rooms/amihan-garden-room/", link: "See the Garden Room" },
  { id: "hapag", name: "Hapag", text: "The main dining room. Breakfast starts at 6:30 AM.", x: 45, y: 21, href: "/dining/", link: "See the menu" },
  { id: "pool", name: "Pool", text: "Open to overnight guests, day tour guests and anyone who pays the entrance fee, with a shallow end for children.", x: 50, y: 47, href: "/rates/#day-tour", link: "See day tour rates" },
  { id: "spa", name: "Hilot hut", text: "Massage by appointment, away from the pool and the music.", x: 77, y: 25, href: "/experiences/#wellness", link: "See wellness" },
  { id: "cottages", name: "Cottages", text: "Kubo and payag cottages for families who come for the day.", x: 78, y: 55, href: "/rates/#cottages", link: "See cottage rates" },
  { id: "villa", name: "Dagat Beach Villa", text: "One villa on its own, with a deck facing the sea.", x: 19, y: 58, href: "/rooms/dagat-beach-villa/", link: "See the villa" },
  { id: "boats", name: "Boat landing", text: "Island trips meet here early in the morning.", x: 62, y: 76, href: "/experiences/#island-hopping", link: "See boat trips" },
];
