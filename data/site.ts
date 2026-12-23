/** Everything here is SAMPLE data. Replace the contact block before any real use. */
export const site = {
  name: "Cho Hotel & Resort",
  // Used only for absolute Open Graph URLs. Change this to the deployed address.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  city: "Mati City, Davao Oriental, Philippines",
  description:
    "A concept beach resort in Mati City, Davao Oriental: garden rooms, a beachfront villa, grilled seafood and slow days by the water.",
  credit: "Concept website by Camille Atibagos",
  sampleRates: "Sample rates for concept purposes",
};

export const promo = {
  tag: "Sample offer",
  text: "Stay three weeknights, pay for two in a Garden Room.",
  href: "/rates/",
};

export const contact = {
  note: "Cho is a fictional resort, so these do not reach a real front desk.",
  address: "Sample address, Mati City, Davao Oriental",
  hours: "Front desk: 7:00 AM to 9:00 PM",
};

/** Shown by every message, call and email button. See components/DemoDialog.tsx. */
export const demo = {
  title: "This is a demo website",
  text: "Cho Hotel & Resort is a concept, so bookings are not available. Want a website like this for your hotel or resort? Let's talk.",
  contact: { label: "Contact Camille", href: "mailto:atibagos.camille10@gmail.com?subject=Website%20inquiry" },
  portfolio: { label: "View portfolio", href: "https://who-is-cho.vercel.app/" },
};

export type NavLink = { label: string; href: string };

export const navLeft: NavLink[] = [
  { label: "Rooms", href: "/rooms/" },
  { label: "Rates", href: "/rates/" },
  { label: "Dining", href: "/dining/" },
  { label: "Experiences", href: "/experiences/" },
];

export const navRight: NavLink[] = [
  { label: "Events", href: "/events/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];

export const footerGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Stay",
    links: [
      { label: "All rooms", href: "/rooms/" },
      { label: "Overnight rates", href: "/rates/#overnight" },
      { label: "Day tour", href: "/rates/#day-tour" },
      { label: "Cottages", href: "/rates/#cottages" },
    ],
  },
  {
    title: "Do",
    links: [
      { label: "Dining", href: "/dining/" },
      { label: "Experiences", href: "/experiences/" },
      { label: "Nearby attractions", href: "/experiences/#nearby" },
      { label: "Events", href: "/events/" },
    ],
  },
  {
    title: "Plan",
    links: [
      { label: "Gallery", href: "/gallery/" },
      { label: "Location", href: "/contact/" },
      { label: "Directions", href: "/contact/#directions" },
      { label: "Questions", href: "/contact/#faq" },
    ],
  },
];

export const highlights = [
  { icon: "wave", title: "On the shore", text: "Sand begins where the garden path ends." },
  { icon: "pool", title: "Open-air pool", text: "A shallow end for children, shade on both sides." },
  { icon: "fish", title: "Grilled to order", text: "Pick your fish and have it cooked over coconut charcoal." },
  { icon: "board", title: "Boards for hire", text: "Surf and skim lessons by the hour." },
  { icon: "boat", title: "Island days", text: "Small boat trips out to Pujada Bay." },
  { icon: "leaf", title: "Hilot by the garden", text: "Traditional Filipino massage in a quiet hut." },
] as const;
