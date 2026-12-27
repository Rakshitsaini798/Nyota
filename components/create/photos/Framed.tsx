import { useId, useLayoutEffect, useRef } from "react";
import { c, pen } from "@/components/art";
import type { Placed } from "../draft";
import { type Figure, Silhouette } from "./figures";
import { type Form, lay, lights, shapes } from "./frames";
import { usePhoto } from "./store";

type Props = { form: Form; photo?: Placed; /** Who stands in it while there is no photo. */ figure?: Figure };

/** A photo in its frame, or the frame with a figure. It is one drawing, so it can have any size. */
export function Framed({ form, photo, figure }: Props) {
  const id = useId();
  const url = usePhoto(photo?.id);
  // A new photo fades softly into its frame. One that was already there does not: frames may move, and open again
  const picture = useRef<SVGImageElement>(null);
  const last = useRef<string>(undefined);
  useLayoutEffect(() => {
    if (url && last.current !== undefined && last.current !== url) picture.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease" });
    last.current = url ?? "";
  }, [url]);
  const { w, h, out, open } = shapes[form];
  const at = photo && lay(form, photo);
  const door = form !== "rosette" && form !== "bulbs";
  return (
    <svg className="framed" viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      <clipPath id={id}>
        <path d={open} />
      </clipPath>
      <path d={open} className="framed-ground" />
      <g clipPath={`url(#${id})`}>
        {!photo && figure && <Silhouette of={figure} />}
        {at && url && <image ref={picture} key={url} href={url} x={at.x} y={at.y} width={at.w} height={at.h} preserveAspectRatio="none" className="framed-photo" />}
      </g>
      <path d={out + open} fillRule="evenodd" fill={form === "bulbs" ? c.deep : c.rose} />
      {/* The gold lip lies on the band, so nothing of the photo is covered twice */}
      <path d={open} stroke={c.gold} strokeWidth="4.5" strokeLinejoin="round" />
      <path d={out} {...pen} strokeWidth="2.2" />
      {form === "bulbs" && lights.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.6" fill={c.butter} stroke={c.line} strokeWidth="1.2" />)}
      {door && <path d={`M1.5 ${h - 26}H27V${h - 1.5}H1.5ZM${w - 27} ${h - 26}H${w - 1.5}V${h - 1.5}H${w - 27}Z`} fill={c.gold} {...pen} strokeWidth="1.8" />}
    </svg>
  );
}
