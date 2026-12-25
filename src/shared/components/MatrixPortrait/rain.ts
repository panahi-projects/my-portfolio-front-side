export const size = 480;
const step = 16;
const cells = size / step;
const alphabet = "01010123456789ABCDEFZXY+*#<>{}=アカサタナハマヤラワヲン";

// Coordinates in the original 640px photograph, before the square crop.
const outline = `M110 482 Q116 425 143 406 Q170 389 263 348 L270 340
  Q272 326 267 297 Q250 276 246 242 Q234 220 236 200 Q238 190 245 197
  L240 130 Q235 94 271 73 Q294 28 344 41 C379 51 399 69 413 104 L418 141
  L417 200 Q428 191 429 208 Q427 234 412 247 L397 292 Q393 324 406 336
  L418 343 Q463 357 526 405 Q568 426 594 482 Z`;

function layer(width = size, height = size) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d");
}

function paintPortrait(ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
  const shape = new Path2D(outline);
  ctx.save();
  ctx.translate(-88, 0);
  ctx.clip(shape);
  ctx.drawImage(image, 0, 0);
  ctx.restore();

  // Map the photo's luminance to a green duotone once, outside the animation loop.
  const pixels = ctx.getImageData(0, 0, size, size);
  const rgba = pixels.data;
  for (let i = 0; i < rgba.length; i += 4) {
    if (!rgba[i + 3]) continue;
    const y = i / (size * 4);
    const fade = Math.min(1, (size - y) / 150);
    const light = Math.max(0, (rgba[i] * 0.3 + rgba[i + 1] * 0.6 + rgba[i + 2] * 0.1 - 12) / 229);
    rgba[i] = 2 + light * light * 222 * fade;
    rgba[i + 1] = 9 + light * 248 * fade;
    rgba[i + 2] = 10 + light * 193 * fade;
  }
  ctx.putImageData(pixels, 0, 0);
  ctx.globalCompositeOperation = "destination-over";
  const glow = ctx.createRadialGradient(240, 240, 60, 240, 240, 300);
  glow.addColorStop(0, "#075438");
  glow.addColorStop(1, "#010b0b");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  return rgba;
}

export function createRain(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  const portrait = layer();
  const glyphs = layer(alphabet.length * step, step * 2);
  if (!ctx || !portrait || !glyphs) return;

  const rgba = paintPortrait(portrait, image);
  glyphs.font = "bold 14px monospace";
  glyphs.textAlign = "center";
  for (const [i, char] of Array.from(alphabet).entries()) {
    glyphs.fillStyle = "#22fa86";
    glyphs.fillText(char, i * step + step / 2, 13);
    glyphs.fillStyle = "#ccffeb";
    glyphs.fillText(char, i * step + step / 2, step + 13);
  }

  const columns = Array.from({ length: cells }, (_, col) => ({
    passes: 1 + Math.floor(Math.random() * 3),
    offset: Math.random() * cells,
    length: 8 + Math.random() * 13,
    rows: Array.from({ length: cells }, (_, row) => {
      const x = col * step + step / 2;
      const y = row * step + step / 2;
      const pixel = (y * size + x) * 4;
      const background = !rgba[pixel + 3];
      const lens = y > 170 && y < 225 && x > 162 && x < 311 && rgba[pixel + 1] < 95;
      const opacity = background ? 1 : lens ? 0.55 : Math.max(0.04, (y - 330) / 160);
      return {
        opacity,
        seed: Math.random() * alphabet.length,
        changes: 4 + Math.floor(Math.random() * 12),
      };
    }),
  }));

  // Whole passes and glyph cycles keep the eight-second loop seamless.
  let phase = 0;
  return (seconds: number) => {
    phase = (phase + seconds / 8) % 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.drawImage(portrait.canvas, 0, 0);
    ctx.globalCompositeOperation = "lighter";
    const scan = phase * cells * 2 - 6;
    columns.forEach(({ passes, offset, length, rows }, col) => {
      const head = (phase * passes * cells + offset) % cells;
      rows.forEach(({ opacity, seed, changes }, row) => {
        const distance = (head - row + cells) % cells;
        const trail = Math.max(0, 1 - distance / length);
        const sweep = Math.max(0, 1 - Math.abs(scan - row) / 4);
        const change = Math.floor(phase * changes + seed) % changes;
        const glyph = (Math.floor(seed) + change * 7) % alphabet.length;
        ctx.globalAlpha = Math.min(1, opacity * (0.09 + trail * trail * 0.84) + sweep * 0.25);
        ctx.drawImage(
          glyphs.canvas,
          glyph * step,
          distance < 1 ? step : 0,
          step,
          step,
          col * step,
          row * step,
          step,
          step
        );
      });
    });
  };
}
