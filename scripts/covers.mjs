import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const sources = JSON.parse(await readFile("data/covers.json", "utf8"));
await mkdir("public/covers", { recursive: true });

async function prepareCover({ isbn, url }) {
  const file = `public/covers/${isbn}.webp`;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
        throw new Error(`Invalid image response (${response.status})`);
      }
      const bytes = Buffer.from(await response.arrayBuffer());
      const image = sharp(bytes, { limitInputPixels: 24000000 });
      const { width, height, hasAlpha } = await image.metadata();
      if (!width || !height || width < 200 || height < 300) throw new Error("Image too small");
      // Next Level supplies square images with transparent padding around the book.
      if (width === height && hasAlpha) image.trim({ threshold: 1 });
      const output = await image.resize({ height: 900, withoutEnlargement: true })
        .webp({ quality: 90 }).toBuffer();
      await writeFile(file, output);
      console.log("Cover ready", isbn);
      return;
    } catch (error) {
      if (attempt === 2) console.warn("Cover unavailable", isbn, error.message);
    }
  }
}

const queue = Object.values(sources);
async function worker() {
  while (queue.length) await prepareCover(queue.shift());
}
await Promise.all([worker(), worker(), worker()]);
