import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const assets = JSON.parse(
  readFileSync(resolve(root, "src/data/assets.json"), "utf8"),
);
const missing = Object.entries(assets).filter(
  ([, asset]) =>
    !asset.src.startsWith("/assets/") ||
    !existsSync(resolve(root, "public", asset.src.slice(1))) ||
    !(asset.width > 0 && asset.height > 0),
);
if (missing.length)
  throw new Error(
    `Invalid or missing café assets: ${missing.map(([name]) => name).join(", ")}`,
  );
console.log(
  `Verified ${Object.keys(assets).length} bundled café images and their dimensions.`,
);

// Guard against reintroducing binary-only client images that MonstarX skips.
const clientPhotos = Object.entries(assets).filter(([name]) =>
  name.startsWith("client-"),
);
for (const [name, asset] of clientPhotos) {
  const svg = readFileSync(resolve(root, "public", asset.src.slice(1)));
  const text = svg.toString("utf8");
  const embedded = text.match(/href="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/);
  const photo = embedded && Buffer.from(embedded[1], "base64");
  const originalPath = resolve(root, "public/assets", `${name}.webp`);
  if (
    !asset.src.endsWith(".svg") ||
    svg.length >= 400_000 ||
    svg.length !== asset.bytes ||
    !Buffer.from(text, "utf8").equals(svg) ||
    !text.includes(`viewBox="0 0 ${asset.width} ${asset.height}"`) ||
    !photo ||
    photo.toString("ascii", 0, 4) !== "RIFF" ||
    photo.toString("ascii", 8, 12) !== "WEBP" ||
    (existsSync(originalPath) && !photo.equals(readFileSync(originalPath))) ||
    /<(?:script|foreignObject)\b|(?:href|src)="https?:/i.test(text)
  ) {
    throw new Error(`Invalid or non-self-contained MonstarX photo: ${name}`);
  }
}
console.log(
  `Verified ${clientPhotos.length} self-contained text SVGs under 400,000 bytes; compared original WebPs where available.`,
);
