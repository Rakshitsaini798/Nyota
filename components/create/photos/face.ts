/** Where a face is in a photo: its middle and its width, as parts of the photo's width and height. */
export type Face = { x: number; y: number; w: number };

type Finder = { detect: (source: CanvasImageSource) => Promise<{ boundingBox: DOMRectReadOnly }[]> };

/**
 * Looks for faces, on this device and without any help from outside. Some browsers can do it themselves.
 * In the others it is a careful guess from the colours of the photo, and an empty list when nothing is clear:
 * the photo then simply stands in the middle, and the customer moves it.
 */
export async function findFaces(photo: HTMLCanvasElement): Promise<Face[]> {
  const Own = (window as { FaceDetector?: new (options: { maxDetectedFaces: number }) => Finder }).FaceDetector;
  if (Own) {
    try {
      const found = await new Own({ maxDetectedFaces: 6 }).detect(photo);
      if (found.length)
        return found.map(({ boundingBox: b }) => ({ x: (b.x + b.width / 2) / photo.width, y: (b.y + b.height / 2) / photo.height, w: b.width / photo.width })).sort((a, b) => b.w - a.w);
    } catch {
      // It is there, but does not work on this device
    }
  }
  return guess(photo);
}

const SMALL = 112;
function guess(photo: HTMLCanvasElement): Face[] {
  const scale = SMALL / Math.max(photo.width, photo.height);
  const [w, h] = [Math.max(8, Math.round(photo.width * scale)), Math.max(8, Math.round(photo.height * scale))];
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  pen.imageSmoothingQuality = "high";
  pen.drawImage(photo, 0, 0, w, h);
  const { data } = pen.getImageData(0, 0, w, h);

  // How much each point looks like skin, light or dark: that lies in its warmth, not in its brightness.
  // The sums make it quick to ask how much of it is in any box
  const sums = new Float32Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++)
    for (let x = 0, line = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const bright = 0.299 * r + 0.587 * g + 0.114 * b;
      const blue = 128 - 0.169 * r - 0.331 * g + 0.5 * b;
      const red = 128 + 0.5 * r - 0.419 * g - 0.081 * b;
      line += bright < 32 || bright > 246 ? 0 : Math.exp(-(((red - 153) / 11) ** 2) - ((blue - 106) / 13) ** 2);
      sums[(y + 1) * (w + 1) + x + 1] = sums[y * (w + 1) + x + 1] + line;
    }
  const skin = (x0: number, y0: number, x1: number, y1: number) => {
    const [l, t, r, b] = [Math.max(0, x0), Math.max(0, y0), Math.min(w, x1), Math.min(h, y1)].map(Math.round);
    if (r <= l || b <= t) return { all: 0, part: 0 };
    const all = sums[b * (w + 1) + r] - sums[t * (w + 1) + r] - sums[b * (w + 1) + l] + sums[t * (w + 1) + l];
    return { all, part: all / ((r - l) * (b - t)) };
  };

  // A face is a tall patch of skin with something else beside and above it. Under it there may be more: the neck
  const found: (Face & { score: number })[] = [];
  for (let fw = Math.min(w, h) * 0.1; fw < Math.min(w, h) * 0.56; fw *= 1.18) {
    const fh = fw * 1.28;
    for (let cy = fh / 2; cy < h - fh / 2; cy += Math.max(1, fw / 9))
      for (let cx = fw / 2; cx < w - fw / 2; cx += Math.max(1, fw / 9)) {
        const [l, t, r, b] = [cx - fw / 2, cy - fh / 2, cx + fw / 2, cy + fh / 2];
        // The corners of the box are not part of a face
        const inside = skin(l + fw * 0.12, t + fh * 0.12, r - fw * 0.12, b - fh * 0.08).part;
        if (inside < 0.34) continue;
        const beside = (skin(l - fw * 0.42, t, l - fw * 0.04, b).part + skin(r + fw * 0.04, t, r + fw * 0.42, b).part) / 2;
        const above = skin(l, t - fh * 0.34, r, t - fh * 0.02).part;
        const high = Math.exp(-(((cy / h - 0.36) / 0.34) ** 2));
        found.push({ x: cx / w, y: cy / h, w: fw / w, score: (inside - 0.62 * beside - 0.42 * above) * (0.55 + 0.45 * high) * (fw / Math.min(w, h)) ** 0.22 });
      }
  }
  found.sort((a, b) => b.score - a.score);
  const [best] = found;
  if (!best || best.score < 0.2) return [];
  const apart = (a: Face, b: Face) => Math.hypot((a.x - b.x) * w, (a.y - b.y) * h) > 1.1 * Math.max(a.w, b.w) * w;
  // Others in the same photo are about as large, and about as clear
  const list = [best];
  for (const f of found) if (list.length < 4 && f.score > best.score * 0.72 && f.w > best.w * 0.62 && f.w < best.w * 1.6 && list.every((o) => apart(o, f))) list.push(f);
  return list.map(({ x, y, w }) => ({ x, y, w }));
}
