import type { ImageName } from "./images";

export type Restaurant = {
  name: string;
  kind: string;
  description: string;
  hours: { label: string; time: string }[];
  image: ImageName;
};

/** SAMPLE venues, hours and menu prices, invented for this concept. */
export const restaurants: Restaurant[] = [
  {
    name: "Hapag",
    kind: "All-day dining",
    description:
      "The main dining room, open to the sand on one side. Garlic rice and eggs in the morning, soups and shared plates the rest of the day.",
    hours: [
      { label: "Breakfast", time: "6:30 to 10:00 AM" },
      { label: "Lunch and dinner", time: "11:00 AM to 9:00 PM" },
    ],
    image: "restaurant",
  },
  {
    name: "Baga Grill",
    kind: "Seafood by the shore",
    description:
      "Baga means ember. Pick your fish, choose grilled, soup or kinilaw, and find a table while the coals do their work.",
    hours: [{ label: "Dinner", time: "4:00 to 10:00 PM" }],
    image: "seafood",
  },
  {
    name: "Dapit-hapon",
    kind: "Drinks at dusk",
    description:
      "A small bar named for late afternoon. Calamansi coolers, fresh coconut and cold beer, served until the last table goes quiet.",
    hours: [{ label: "Daily", time: "3:00 to 11:00 PM" }],
    image: "bar",
  },
];

export const menu = [
  {
    title: "To start",
    items: [
      { name: "Kinilaw na tuna", text: "Raw tuna in coconut vinegar, ginger, chili and red onion", price: 320 },
      { name: "Lumpiang gulay", text: "Crisp vegetable rolls with spiced vinegar", price: 180 },
      { name: "Ensaladang talong", text: "Smoked eggplant, tomato and salted egg", price: 190 },
    ],
  },
  {
    title: "From the grill",
    items: [
      { name: "Inihaw na bangus", text: "Milkfish stuffed with tomato and onion", price: 420 },
      { name: "Inihaw na pusit", text: "Whole squid, soy and calamansi glaze", price: 390 },
      { name: "Manok sa tanglad", text: "Half chicken marinated in lemongrass", price: 380 },
    ],
  },
  {
    title: "To share",
    items: [
      { name: "Sinigang na hipon", text: "Shrimp in sour tamarind broth with greens", price: 460 },
      { name: "Crispy pata", text: "Slow-cooked pork leg, fried until it crackles", price: 780 },
      { name: "Ginataang kalabasa", text: "Squash and long beans in coconut milk", price: 260 },
    ],
  },
  {
    title: "To finish",
    items: [
      { name: "Halo-halo", text: "Shaved ice, sweet beans, leche flan and ube", price: 190 },
      { name: "Turon", text: "Caramelized banana rolls with jackfruit", price: 120 },
      { name: "Tablea", text: "Thick hot chocolate from local cacao", price: 130 },
    ],
  },
];
