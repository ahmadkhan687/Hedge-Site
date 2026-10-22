import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { glob } from "glob";
import sharp from "sharp";

const MOBILE_WIDTHS = [
  320, 480, 640, 768, 960, 1280, 1440, 1600, 1920, 2048,
];
const MIN_SIZE = 10 * 1024;

const files = await glob("public/**/*.{png,jpg,jpeg,webp}", {
  windowsPathsNoEscape: true,
});

for (const file of files) {
  const normalizedPath = file.replaceAll("\\", "/");
  if (
    normalizedPath.includes("/og/") ||
    normalizedPath.includes("/mobile/") ||
    (await stat(file)).size < MIN_SIZE
  ) {
    continue;
  }

  const metadata = await sharp(file).metadata();
  if (!metadata.width) {
    throw new Error(`Could not read image width for ${file}`);
  }

  const extension = path.extname(file);
  const name = path.basename(file, extension);
  const outputDirectory = path.join(path.dirname(file), "mobile");
  const widths = MOBILE_WIDTHS.filter((width) => width <= metadata.width);

  if (widths.length === 0) continue;
  await mkdir(outputDirectory, { recursive: true });

  for (const width of widths) {
    const output = path.join(outputDirectory, `${name}-${width}.webp`);
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 90, effort: 6 })
      .toFile(output);
    console.log(`Created ${output}`);
  }
}
