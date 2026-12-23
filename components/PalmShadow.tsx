/** A faint, blurred palm frond, drawn in code so there is no extra download. */
const leaflets = Array.from({ length: 26 }, (_, i) => {
  const t = i / 25;
  // Points along the curved stem.
  const x = 560 - 520 * t;
  const y = 40 + 330 * t * t + 60 * t;
  const len = 235 * Math.sin(Math.PI * (0.16 + 0.8 * t)) + 24;
  const lean = 0.35 + t * 0.55;
  const leaf = (side: 1 | -1) => {
    const a = side === 1 ? Math.PI / 2 + lean : -Math.PI / 2 - lean * 0.55;
    const ex = x + Math.cos(a) * len;
    const ey = y + Math.sin(a) * len;
    const mx = (x + ex) / 2;
    const my = (y + ey) / 2;
    const w = 11;
    const nx = -Math.sin(a) * w;
    const ny = Math.cos(a) * w;
    const f = (n: number) => n.toFixed(1);
    return `M${f(x)} ${f(y)}Q${f(mx + nx)} ${f(my + ny)} ${f(ex)} ${f(ey)}Q${f(mx - nx)} ${f(my - ny)} ${f(x)} ${f(y)}Z`;
  };
  return leaf(1) + leaf(-1);
}).join("");

export function PalmShadow({ side = "right", className = "" }: { side?: "left" | "right"; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className={`absolute -top-24 w-[34rem] md:w-[46rem] ${side === "right" ? "-right-40" : "-left-40 -scale-x-100"}`}>
        <svg viewBox="-60 -200 680 860" className="sway w-full fill-palm opacity-[0.09] blur-[3px]">
          <path d={leaflets} />
          <path d="M562 36C400 70 160 190 38 432L44 434C170 200 400 82 564 46Z" />
        </svg>
      </div>
    </div>
  );
}
