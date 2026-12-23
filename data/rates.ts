/** SAMPLE rates in Philippine pesos, invented for this concept. Room rates live in rooms.ts. */
export const dayTour = {
  hours: "8:00 AM to 5:00 PM",
  rows: [
    { label: "Adult", detail: "12 years and older", price: 650 },
    { label: "Child", detail: "4 to 11 years", price: 400 },
    { label: "Toddler", detail: "3 years and younger", price: 0 },
  ],
  includes: ["Entrance", "Pool and beach access", "Set lunch", "Shower and changing rooms"],
};

export const cottages = [
  { label: "Kubo", detail: "Up to 6 people, table and benches", price: 800 },
  { label: "Payag", detail: "Up to 12 people, grill and sink", price: 1500 },
  { label: "Beach pavilion", detail: "Up to 60 people, lights and power outlets", price: 3500 },
];

export const entrance = [
  { label: "Adult", detail: "12 years and older", price: 150 },
  { label: "Child", detail: "4 to 11 years", price: 100 },
  { label: "Senior or PWD", detail: "With valid ID", price: 120 },
  { label: "Toddler", detail: "3 years and younger", price: 0 },
];

export const rateNotes = [
  "Check-in is at 2:00 PM and check-out is at 12:00 noon.",
  "Weekend rates cover Friday and Saturday nights and public holidays.",
  "An extra guest with a mattress is ₱850 a night, breakfast included.",
  "Cottage rental does not include entrance.",
];

export const peso = (n: number) => (n === 0 ? "Free" : `₱${n.toLocaleString("en-PH")}`);
