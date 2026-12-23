import type { ImageName } from "./images";

/** SAMPLE packages and prices, invented for this concept. */
export const events: {
  id: string;
  title: string;
  intro: string;
  image: ImageName;
  packages: { name: string; guests: string; price: number; unit?: string; items: string[] }[];
}[] = [
  {
    id: "weddings",
    title: "Weddings",
    intro:
      "Say your vows on the sand and walk to dinner. We host one wedding a day, so the beach, the pavilion and the kitchen are yours.",
    image: "wedding",
    packages: [
      { name: "Barefoot", guests: "Up to 30 guests", price: 85000, items: ["Beach ceremony setup", "Plated dinner", "One night in the Dagat Beach Villa"] },
      { name: "Full celebration", guests: "Up to 100 guests, using the beach and the pavilion together", price: 240000, items: ["Ceremony on the beach, reception across the beach and pavilion", "Buffet dinner and dessert table", "Sound system and lights", "Two nights in the villa, four Garden Rooms"] },
    ],
  },
  {
    id: "birthdays",
    title: "Birthdays",
    intro:
      "From a first birthday with too many balloons to a sixtieth with too much food. Bring the cake and we will set the table.",
    image: "birthday",
    packages: [
      { name: "Payag party", guests: "Up to 12 guests", price: 12500, items: ["Payag cottage for the day", "Shared lunch", "Entrance and pool access"] },
      { name: "Pavilion party", guests: "Up to 40 guests", price: 38000, items: ["Beach pavilion for the day", "Buffet meal", "Table styling", "One kids' activity"] },
    ],
  },
  {
    id: "company-outings",
    title: "Company outings",
    intro:
      "A morning of planning, an afternoon off. We handle meals, rooms and team games so the organizer gets a day out too.",
    image: "outing",
    packages: [
      { name: "Day outing", guests: "20 to 60 guests", price: 1250, unit: "per person", items: ["Entrance and pool access", "Buffet lunch and snack", "Pavilion with projector"] },
      { name: "Overnight outing", guests: "20 to 40 guests", price: 3800, unit: "per person", items: ["Shared rooms", "Three meals and a snack", "Beach games with a host", "Grill dinner by the shore"] },
    ],
  },
];
