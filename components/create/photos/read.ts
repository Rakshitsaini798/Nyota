import { type Face, findFaces } from "./face";

/** What a customer may choose. The phone then offers its gallery and its camera. */
export const PHOTO_TYPES = "image/*,.heic,.heif";
const MOST_MB = 15;
/** The longest side of the copy that is kept: sharp enough for a full screen of video, also a little zoomed in. */
const LONGEST = 2560;

/** Why a file cannot be used, in words for the customer. */
export class Refused extends Error {}

const sniff = async (file: File) => {
  const b = new Uint8Array(await file.slice(0, 64).arrayBuffer());
  const text = String.fromCharCode(...b);
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (text.startsWith("\x89PNG")) return "png";
  if (text.startsWith("RIFF") && text.slice(8, 12) === "WEBP") return "webp";
  if (text.slice(4, 8) === "ftyp" && /hei[cxms]|hev[cx]|mif1|msf1/.test(text.slice(8)) && !text.includes("avif")) return "heic";
  return null;
};

/** A picture the browser can draw, turned the right way up: browsers read that from the file by themselves. */
async function open(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth) throw new Error("empty");
    return { source: img as CanvasImageSource, w: img.naturalWidth, h: img.naturalHeight, done: () => URL.revokeObjectURL(url) };
  } catch (e) {
    URL.revokeObjectURL(url);
    throw e;
  }
}

/**
 * Makes the copy that is kept: upright, not larger than needed, and drawn anew as a JPG, so nothing of what was
 * hidden in the file (place, time, camera) is in it. `w` and `h` are the size of the customer's own photo.
 * The faces are looked for here too, on the device, while the picture is open.
 */
export async function readPhoto(file: File): Promise<{ bytes: ArrayBuffer; w: number; h: number; faces: Face[] }> {
  const name = `“${file.name.length > 34 ? `${file.name.slice(0, 20)}…${file.name.slice(-10)}` : file.name}”`;
  const kind = await sniff(file).catch(() => null);
  if (!kind) throw new Refused(`${name} is not a JPG, PNG, WebP or HEIC photo. Please save it as a JPG and add it again.`);
  if (file.size > MOST_MB * 1024 * 1024) throw new Refused(`${name} is ${Math.ceil(file.size / 1024 / 1024)} MB. Photos can be up to ${MOST_MB} MB, so please choose a smaller copy.`);

  let photo;
  try {
    photo = await open(file).catch(async (e) => {
      if (kind !== "heic") throw e;
      // Safari opens iPhone photos itself. Elsewhere the device's own video decoder can do it
      return (await import("./heic")).openHeic(file);
    });
  } catch {
    throw new Refused(
      kind === "heic"
        ? `This browser cannot open ${name}, because it is an iPhone HEIC photo. Please save it as a JPG and add it again.`
        : `${name} could not be opened. It may be damaged. Please try another copy, or save it as a JPG.`,
    );
  }
  const { source, w, h, done } = photo;
  try {
    const scale = Math.min(1, LONGEST / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const pen = canvas.getContext("2d")!;
    // See-through parts of a PNG would turn black
    pen.fillStyle = "#fff";
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.imageSmoothingQuality = "high";
    pen.drawImage(source, 0, 0, canvas.width, canvas.height);
    const copy = await new Promise<Blob | null>((ready) => canvas.toBlob(ready, "image/jpeg", 0.9));
    const faces = await findFaces(canvas).catch(() => []);
    canvas.width = canvas.height = 0;
    if (!copy) throw new Error("no copy");
    return { bytes: await copy.arrayBuffer(), w, h, faces };
  } catch {
    throw new Refused(`${name} is too large for this device to open. Please choose a smaller copy.`);
  } finally {
    done();
  }
}
