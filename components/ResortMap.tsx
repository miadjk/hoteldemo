"use client";

import { useState } from "react";
import { mapPins } from "@/data/map";
import { TextLink } from "./Button";

const palms = [
  [90, 90], [150, 190], [300, 80], [330, 210], [560, 70], [640, 150], [690, 90], [880, 80], [905, 210], [670, 270], [350, 330], [110, 285], [915, 330], [590, 330],
];

function Palm({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="6" cy="30" rx="22" ry="6" fill="#17332c" opacity=".12" />
      <path d="M0 30C3 16 2 8 0 0" stroke="#8a6a3c" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[-160, -120, -75, -35, 5, 40].map((a, i) => (
        <path key={a} d="M0 0Q14 -11 31 3Q14 -3 0 0Z" fill={i % 2 ? "#1e7a5a" : "#2f8f6c"} transform={`rotate(${a}) scale(1.1)`} />
      ))}
    </g>
  );
}

function Hut({ x, y, w = 46 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 + 5} y="0" width={w - 10} height="22" fill="#fbf7f0" stroke="#17332c" strokeOpacity=".25" />
      <path d={`M${-w / 2} 2L${-w / 4} -20H${w / 4}L${w / 2} 2Z`} fill="#b98f55" />
      <path d={`M${-w / 2} 2L${-w / 4} -20H0V2Z`} fill="#c9a068" />
      <rect x="-5" y="7" width="10" height="15" fill="#17332c" opacity=".45" />
    </g>
  );
}

export function ResortMap() {
  const [active, setActive] = useState(mapPins[2].id);
  const pin = mapPins.find((p) => p.id === active) ?? mapPins[0];
  const number = mapPins.indexOf(pin) + 1;

  return (
    <div className="grid border border-sand bg-background lg:grid-cols-[1fr_20rem]">
      <div className="relative aspect-square overflow-hidden sm:aspect-[1000/620]">
        <svg viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
          <rect width="1000" height="620" fill="#cfe3c8" />
          <path d="M0 0H1000V120C820 170 700 60 480 130S140 170 0 110Z" fill="#bcd8b6" />
          <path d="M0 400C180 360 330 430 520 405S830 350 1000 395V620H0Z" fill="#f0dcb4" />
          <path d="M0 470C190 440 330 500 520 480S820 430 1000 470V620H0Z" fill="#a5e6e8" />
          <path d="M0 505C190 475 330 535 520 515S820 465 1000 505V620H0Z" fill="#5fd7df" />
          <path d="M0 555C190 525 330 585 520 565S820 515 1000 555V620H0Z" fill="#00c8d7" />
          <path d="M0 470C190 440 330 500 520 480S820 430 1000 470" stroke="#fff" strokeWidth="5" fill="none" opacity=".85" />
          <path d="M455 0C440 60 380 90 400 170S500 220 480 300 560 390 620 440M400 190C320 210 280 170 210 185S190 280 190 340M485 260C600 230 680 210 770 185M500 340C620 320 700 340 780 335" stroke="#fbf7f0" strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d="M430 262C470 240 560 246 575 282S540 336 480 330 395 286 430 262Z" fill="#fbf7f0" />
          <path d="M440 270C475 252 550 256 562 284S530 324 482 319 412 288 440 270Z" fill="#00c8d7" />
          <path d="M455 283q10-7 20 0t20 0M490 303q10-7 20 0t20 0" stroke="#fff" strokeWidth="3" fill="none" opacity=".8" />
          {palms.map(([x, y]) => <Palm key={`${x}-${y}`} x={x} y={y} />)}
          <Hut x={180} y={175} /><Hut x={235} y={150} /><Hut x={250} y={200} />
          <Hut x={450} y={150} w={96} />
          <Hut x={770} y={170} w={60} />
          <Hut x={740} y={355} w={38} /><Hut x={785} y={365} w={38} /><Hut x={830} y={352} w={38} />
          <Hut x={190} y={375} w={76} />
          <path d="M610 415h14v95h-14z" fill="#a67c45" />
          <path d="M650 500h62l-10 16h-42zM678 500v-38l24 32z" fill="#fbf7f0" stroke="#17332c" strokeOpacity=".4" />
        </svg>
        <ul>
          {mapPins.map((p, i) => (
            <li key={p.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <button
                type="button"
                aria-pressed={p.id === active}
                aria-controls="map-detail"
                onClick={() => setActive(p.id)}
                className="group flex size-12 items-center justify-center"
              >
                <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-palm font-bold text-white shadow-md transition-transform group-hover:scale-110 group-aria-pressed:scale-110 group-aria-pressed:bg-coral group-aria-pressed:text-ink">{i + 1}</span>
                <span className="sr-only">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div id="map-detail" aria-live="polite" className="flex min-h-56 flex-col justify-center border-t border-sand p-6 md:p-8 lg:border-t-0 lg:border-l">
        <p>Pin {number} of {mapPins.length}</p>
        <h3 className="title-md mt-1">{pin.name}</h3>
        <p className="mt-3">{pin.text}</p>
        <TextLink href={pin.href} className="mt-3 self-start">{pin.link}</TextLink>
      </div>
    </div>
  );
}
