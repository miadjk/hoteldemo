import type { ImageName } from "./images";

export type Activity = { name: string; text: string; duration: string; price: string };
export type ActivityGroup = {
  id: string;
  title: string;
  intro: string;
  image: ImageName;
  items: Activity[];
};

/** SAMPLE activities and prices, invented for this concept. */
export const activityGroups: ActivityGroup[] = [
  {
    id: "water-sports",
    title: "Water sports",
    intro:
      "The Pacific side of Mati is known for its waves. First-timers begin on the sand with an instructor before paddling out.",
    image: "surfing",
    items: [
      { name: "Surf lesson", text: "One instructor, a soft-top board and a rash guard.", duration: "1 hour", price: "₱700" },
      { name: "Skimboarding", text: "Learn to run, drop and glide in ankle-deep water.", duration: "1 hour", price: "₱450" },
      { name: "Kayak hire", text: "Single or double, for calm mornings close to shore.", duration: "1 hour", price: "₱350" },
    ],
  },
  {
    id: "island-hopping",
    title: "Island hopping",
    intro:
      "Boats leave early, before the wind picks up. Trips depend on the weather, and the captain has the final word.",
    image: "island-hopping",
    items: [
      { name: "Half-day boat trip", text: "Swimming and snorkel stops in Pujada Bay, with fruit and water on board.", duration: "Morning", price: "₱4,800 per boat" },
      { name: "Full-day with lunch", text: "A slower route with a packed lunch on the sand.", duration: "Full day", price: "₱7,500 per boat" },
    ],
  },
  {
    id: "wellness",
    title: "Wellness",
    intro:
      "Hilot is a traditional Filipino massage that uses long strokes, firm pressure and warm coconut oil. We keep the menu short and the hut quiet.",
    image: "spa",
    items: [
      { name: "Hilot massage", text: "Full body, with warm oil and banana leaf.", duration: "1 hour", price: "₱950" },
      { name: "Foot soak and rub", text: "Salt, calamansi and a long sit-down.", duration: "30 minutes", price: "₱450" },
      { name: "Sunrise stretch", text: "A gentle group class on the beach.", duration: "45 minutes", price: "Free for overnight guests" },
    ],
  },
  {
    id: "kids",
    title: "Kids' activities",
    intro:
      "Small groups, simple materials and plenty of water breaks. A parent or guardian stays with children under six.",
    image: "kids",
    items: [
      { name: "Sandcastle morning", text: "Buckets, shells and a very serious judging panel.", duration: "1 hour", price: "₱150" },
      { name: "Palm-leaf weaving", text: "Fold a fish, a star or a bracelet to take home.", duration: "45 minutes", price: "₱200" },
      { name: "Beach walk", text: "Look for crabs and learn why we leave shells behind.", duration: "45 minutes", price: "₱150" },
    ],
  },
];

export const carousel: { title: string; text: string; image: ImageName; href: string }[] = [
  { title: "Catch a first wave", text: "Lessons by the hour, board included.", image: "surfing", href: "/experiences/#water-sports" },
  { title: "Spend a day in Pujada Bay", text: "Swim stops, snorkels and a packed lunch.", image: "island-hopping", href: "/experiences/#island-hopping" },
  { title: "Book an hour of hilot", text: "Warm coconut oil in a quiet hut.", image: "spa", href: "/experiences/#wellness" },
  { title: "Build something in the sand", text: "Morning activities for children.", image: "kids", href: "/experiences/#kids" },
  { title: "Stay out for sunset", text: "Coolers at Dapit-hapon from three o'clock.", image: "sunset", href: "/dining/" },
];
