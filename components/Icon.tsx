const paths = {
  wave: "M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 14c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2",
  pool: "M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 1 4 0M8 8h8M8 12h8M2 19c2.5 0 2.5-1.5 5-1.5S9.500 19 12 19s2.500-1.500 5-1.500S19.500 19 22 19",
  fish: "M3 12c3-5 8-6 12-3.500L20 5.500c-.8 2.500-.8 10.500 0 13L15 15.500C11 18 6 17 3 12ZM8 11.200v.1",
  board: "M19 3C11 4 5 11 4 20c9-1 14-8 15-17ZM8 16 19 3M9 20.500c-.5-1.500-2.500-3.500-4.500-4.500",
  boat: "M3 15h18l-2.500 4.500h-13L3 15ZM11 15V3l7.500 9H11M8 12V6l-3.500 6H8",
  leaf: "M5 20C4 10 9 4 20 4c0 11-6 16-15 16ZM5 20c2-5 5-8 9-10",
  menu: "M3 7h18M3 12h18M3 17h18",
  close: "M5 5l14 14M19 5 5 19",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  plus: "M12 5v14M5 12h14",
  phone: "M6 3h3l1.500 5L8 10c1 2.500 3.500 5 6 6l2-2.500 5 1.500v3c0 1.700-1.300 3-3 3C10.500 21 3 13.500 3 6c0-1.700 1.300-3 3-3Z",
  message: "M4 4h16v12H11l-5 4v-4H4V4ZM8 9h8M8 12h5",
  mail: "M3 5h18v14H3V5ZM3 6l9 7 9-7",
  pin: "M12 21c-4-5-6.500-8-6.500-11.500a6.500 6.500 0 0 1 13 0C18.500 13 16 16 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  check: "M5 12.500l4.500 4.500L19 7",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={paths[name]} />
    </svg>
  );
}
