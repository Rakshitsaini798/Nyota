import { useId } from "react";
import { c, foil, pen } from "@/components/art";
import type { Frame } from "@/content/photos";
import type { Placed } from "../draft";
import { usePhoto } from "./store";

/** The width of the pink band around the photo, and the room its outer line needs. */
const BAND = 17;
const EDGE = 1.5;

/** The opening of a frame, and the whole frame around it. */
export function sizeOf({ ratio }: Frame) {
  const [a, b] = ratio.split(":").map(Number);
  // All of them cover about the same area, so their lines look equally strong
  const unit = Math.sqrt(72000 / (a * b));
  const [iw, ih] = [Math.round(a * unit), Math.round(b * unit)];
  return { iw, ih, w: iw + 2 * BAND, h: ih + 2 * BAND };
}

/** The outside of a frame, and its opening. The arch is the one on the homepage: a round top, and a soft lobed lip inside. */
function linesOf(frame: Frame) {
  const { iw, ih, w, h } = sizeOf(frame);
  const [x, y, r, b] = [EDGE, EDGE, w - EDGE, h - EDGE];
  if (frame.form === "arch") {
    const half = (r - x) / 2;
    return { out: `M${x} ${b}V${y + half}A${half} ${half} 0 0 1 ${r} ${y + half}V${b}Z`, open: `${foil(BAND, BAND, iw, ih, 9)}Z` };
  }
  if (frame.form === "round") {
    const ring = (rx: number, ry: number) => `M${w / 2 - rx} ${h / 2}A${rx} ${ry} 0 1 1 ${w / 2 + rx} ${h / 2}A${rx} ${ry} 0 1 1 ${w / 2 - rx} ${h / 2}Z`;
    return { out: ring((r - x) / 2, (b - y) / 2), open: ring(iw / 2, ih / 2) };
  }
  return { out: `M${x} ${y}H${r}V${b}H${x}Z`, open: `M${BAND} ${BAND}h${iw}v${ih}h${-iw}Z` };
}

/** What a photo has to cover. The lobes of the arch reach a little past its sides. */
export function openingOf(frame: Frame) {
  const { iw, ih } = sizeOf(frame);
  const [side, top] = frame.form === "arch" ? [iw * 0.04, iw * 0.047] : [0, 0];
  return { x: BAND - side, y: BAND - top, w: iw + 2 * side, h: ih + top };
}

/** Where a photo lies behind the opening of its frame: it always fills it. `scale` is one pixel of the photo. */
export function lay(frame: Frame, p: Placed) {
  const o = openingOf(frame);
  const scale = Math.max(o.w / p.w, o.h / p.h) * p.zoom;
  const [w, h] = [p.w * scale, p.h * scale];
  return { x: o.x - (w - o.w) * p.x, y: o.y - (h - o.h) * p.y, w, h, scale };
}

/** The short side of what is seen of a photo, in its own pixels. Under this it looks soft in a video. */
const SHARP = 600;
export function looksSoft(frame: Frame, p: Placed) {
  const { w, h } = openingOf(frame);
  return Math.min(w, h) / lay(frame, p).scale < SHARP;
}

/**
 * A photo in its frame, or the empty frame. `loose` also shows, faintly, what falls outside of it.
 * It is one drawing, so it can have any size.
 */
export function Framed({ frame, photo, loose = false }: { frame: Frame; photo: Placed | null; loose?: boolean }) {
  const id = useId();
  const url = usePhoto(photo?.id);
  const { w, h } = sizeOf(frame);
  const { out, open } = linesOf(frame);
  const at = photo && lay(frame, photo);
  const picture = at && url && { href: url, x: at.x, y: at.y, width: at.w, height: at.h, preserveAspectRatio: "none" };
  return (
    <svg className="framed" viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      {loose && picture && <image {...picture} opacity="0.22" />}
      <path d={out + open} fillRule="evenodd" fill={c.rose} />
      <path d={open} fill={c.paper} className="framed-ground" />
      {picture && (
        <>
          <clipPath id={id}>
            <path d={open} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <image key={url} {...picture} className="framed-photo" />
          </g>
        </>
      )}
      <path d={open} stroke={c.gold} strokeWidth="4" />
      <path d={out} {...pen} strokeWidth="2.2" />
    </svg>
  );
}
