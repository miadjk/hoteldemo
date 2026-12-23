// Downloads each photo once, crops and compresses it to WebP, makes the JPG share images,
// and writes public/images/CREDITS.md. Usage: node scripts/fetch-photos.mjs [--force]
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

// name, Pexels id, page slug, photographer, size, crop anchor, area to cut from a 4000px-wide copy
const photos = [
  ["hero-beach", 9140059, "wood-logs-on-the-beach", "Mark Escalante", "wide", "south"],
  ["resort-exterior", 14036481, "hotel-building-with-straw-roof-among-palm-trees", "Quang Nguyen Vinh", "wide"],
  ["pool", 14036482, "swimming-pool-in-summer", "Quang Nguyen Vinh", "wide"],
  ["sunset", 16311569, "silhouette-of-boat-sailing-in-water-on-sunset", "Clifford Patricio", "wide", "south"],
  ["room-garden-1", 16436911, "neatly-made-bed-and-a-hanging-lamp-in-a-hotel-room", "Luis Zambrano", "card"],
  ["room-garden-2", 16436925, "neatly-made-bed-and-a-hanging-lamp-in-a-hotel-room-with-the-view-of-tropical-vegetation-out-the-window", "Luis Zambrano", "card"],
  ["room-garden-3", 16436995, "a-couple-sitting-on-the-bed-in-a-hotel-room-and-looking-at-the-palm-trees-outside-of-the-window", "Luis Zambrano", "card"],
  ["room-pool-1", 14025032, "twin-bedroom-in-hotel-room", "Quang Nguyen Vinh", "card"],
  ["room-pool-2", 14025023, "beds-inside-a-hotel-room", "Quang Nguyen Vinh", "card"],
  ["room-pool-3", 31229484, "cozy-balcony-with-tropical-view-at-sunset", "AnnRoth 20", "card"],
  ["room-family-1", 29000313, "luxurious-tropical-resort-bedroom-with-canopy-bed", "Quang Nguyen Vinh", "card"],
  ["room-family-2", 29000312, "luxurious-tropical-hotel-room-with-canopy-bed", "Quang Nguyen Vinh", "card"],
  ["room-family-3", 4917176, "interior-of-typical-villa-located-in-lush-tropical-garden", "Maria Orlova", "card"],
  ["room-villa-1", 6775268, "terrace-of-modern-villa-overlooking-ocean", "Ben Mack", "card"],
  ["room-villa-2", 41389822, "luxury-beachfront-bedroom-with-ocean-view", "Alef Morais", "card"],
  ["room-villa-3", 2549018, "brown-wicker-chairs-and-table-beside-body-of-water", "Asad Photo Maldives", "card"],
  ["restaurant", 3660229, "brown-wooden-table-and-chairs-on-beach", "Mateusz Dach", "card"],
  ["filipino-food", 35482846, "traditional-filipino-boodle-fight-on-banana-leaves", "Elly Mar Tamayor", "card"],
  ["seafood", 19316738, "seafood-grilling-at-barbecue", "Marcus Luu", "card"],
  ["bar", 19068966, "coconut-drink-on-hand", "Efecan Efe", "card"],
  ["surfing", 319898, "beach-fun-landscape-leisure", "Atlantic Ambience", "card"],
  ["island-hopping", 16812195, "top-view-of-a-coastline-with-boats-in-philippines", "Ferdie Cayanga", "card", "centre", { left: 300, top: 720, width: 1800, height: 1350 }],
  ["spa", 7796159, "bottle-with-dropper-and-rolled-face-towels-on-a-wooden-tray", "Alesia Kozik", "card"],
  ["kids", 7862532, "photo-of-kids-playing-with-sand", "Kindel Media", "card"],
  ["wedding", 10744427, "beach-wedding-setting", "Miriam Salgado", "card"],
  ["birthday", 28487964, "rustic-outdoor-party-decorations-with-balloons", "Jonathan Borba", "card"],
  ["outing", 6127330, "a-dining-set-up-on-a-long-table-by-the-seaside", "Rachel Claire", "card"],
];
const share = ["hero-beach", "resort-exterior", "pool", "sunset", "room-garden-1", "room-pool-1", "room-family-1", "room-villa-1", "filipino-food", "surfing", "wedding"];
const sizes = { wide: [1920, 1080], card: [1000, 750] };
const force = process.argv.includes("--force");
mkdirSync("public/images/og", { recursive: true });

await Promise.all(photos.map(async ([name, id, , , size, position = "centre", area]) => {
  const file = `public/images/${name}.webp`;
  if (existsSync(file) && !force) return;
  const res = await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=srgb&w=${area ? 4000 : size === "wide" ? 2400 : 1500}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const original = Buffer.from(await res.arrayBuffer());
  const input = area ? await sharp(original).extract(area).toBuffer() : original;
  const [width, height] = sizes[size];
  await sharp(input).rotate().resize(width, height, { fit: "cover", position }).webp({ quality: 74, effort: 6 }).toFile(file);
  if (share.includes(name)) await sharp(input).rotate().resize(1200, 630, { fit: "cover", position }).jpeg({ quality: 78, mozjpeg: true }).toFile(`public/images/og/${name}.jpg`);
}));

writeFileSync("public/images/CREDITS.md", `# Photo credits

All photos are from Pexels and used under the [Pexels License](https://www.pexels.com/license/).
Each was cropped and compressed to WebP. JPG copies in \`og/\` are the same photos, cropped for link previews.
The photos set a mood. They do not show Cho Hotel & Resort, which is fictional, or places in Mati City.

| File | Photographer | Source |
| --- | --- | --- |
${photos.map(([name, id, slug, by]) => `| ${name}.webp | ${by} | https://www.pexels.com/photo/${slug}-${id}/ |`).join("\n")}
`);
console.log(`${photos.length} photos ready`);
