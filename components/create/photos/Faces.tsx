import type { CSSProperties } from "react";
import type { OccasionSlug } from "@/content/occasions";
import type { Seat } from "@/content/photos";
import type { Template } from "@/content/templates";
import { type Draft, type Placed, photosIn, roleOf, seatsOf, wayOf } from "../draft";
import { Framed } from "./Framed";
import type { Figure } from "./figures";
import { type Form, formOf, shapes } from "./frames";

/** The figure that waits for a person's photo. Any other word than these gets the neutral one. */
export const figureOf = (role: string): Figure => (/^(bride|wife)$/i.test(role) ? "woman" : /^(groom|husband)$/i.test(role) ? "man" : "anyone");
export const figureFor: Record<OccasionSlug, Figure> = { weddings: "couple", engagements: "couple", anniversaries: "couple", birthdays: "child", housewarmings: "home", parties: "friends" };

export type Face = { seat: Seat; form: Form; photo?: Placed; figure: Figure };

/** What stands on the invitation: the photos in their frames, and with `posing` also the frames that are still waiting for one. */
export function facesOf(t: Template, d: Draft, posing = false): Face[] {
  const way = wayOf(t, d);
  if (!way) return [];
  const form = formOf(t.occasion, way);
  return seatsOf(t, d)
    .map((seat) => ({ seat, form, photo: d.photos[seat], figure: seat === "first" || seat === "second" ? figureOf(roleOf(t, d, seat)) : figureFor[t.occasion] }))
    .filter((f) => posing || f.photo);
}

/** The frames side by side on the invitation. `lit` is the person who is being filled in, and `children` a seal that lies on them. */
export const Faces = ({ faces, lit, children }: { faces: Face[]; lit?: Seat | null; children?: React.ReactNode }) => (
  <div className="faces" style={{ "--ratio": shapes[faces[0].form].w / shapes[faces[0].form].h, "--count": faces.length } as CSSProperties}>
    <div>
      {faces.map((f) => (
        <span key={f.seat} data-glide={f.seat} data-lit={lit === f.seat ? "" : undefined} data-unlit={lit && lit !== f.seat ? "" : undefined}>
          <Framed form={f.form} photo={f.photo} figure={f.figure} />
        </span>
      ))}
      {children}
    </div>
  </div>
);

/** The photos in one small row, for lists. */
export const Strip = ({ template, draft }: { template: Template; draft: Draft }) => (
  <span className="strip">
    {photosIn(template, draft).map(({ seat, photo }) => (
      <Framed key={seat} form={formOf(template.occasion, wayOf(template, draft)!)} photo={photo} />
    ))}
  </span>
);
