"use client";

import type { Field, FieldId } from "@/content/fields";
import { languageOf } from "@/content/languages";
import { oneSeat } from "@/content/photos";
import type { Template } from "@/content/templates";
import type { Asked } from "../chapters/Entry";
import { type Draft, wayOf } from "../draft";
import { figureFor } from "../photos/Faces";
import { formOf } from "../photos/frames";
import { hints } from "./Couple";
import { type FrameWork, Portrait } from "./Portrait";
import { Stamp } from "./Stamp";
import { Written } from "./Written";

const whose = { birthdays: "the birthday star", housewarmings: "your family or home", parties: "the party" } as const;
const partyHints = { en: "Name of the party", hi: "पार्टी का नाम", mr: "पार्टीचे नाव" };
const familyHints = { en: "Your family’s name", hi: "परिवार का नाम", mr: "कुटुंबाचे नाव" };

/** The occasions with one name: a birthday star with a gold seal, a family in the frame of its new home, and a party that is all about its title. */
export function Lone({ template, draft, work, ...asked }: Asked & { template: Template; draft: Draft; work: FrameWork }) {
  const occasion = template.occasion as keyof typeof whose;
  const { code } = languageOf(asked.language);
  const field = (id: FieldId) => template.fields.find((f) => f.id === id) as Field;
  const seat = oneSeat[occasion];
  const way = wayOf(template, draft);
  const frame = way && <Portrait seat={seat} form={formOf(occasion, way)} figure={figureFor[occasion]} photo={draft.photos[seat]} of={asked.details.name?.trim() || whose[occasion]} work={work} />;
  const age = field("age");
  if (occasion === "parties")
    return (
      <div className="lone lone-party" data-bare={way ? undefined : ""}>
        <div>
          <Written f={field("title")} kind="title" label="Name of the party" quiet hint={partyHints[code]} {...asked} />
          <Written f={field("hosts")} kind="name" label="Hosted by" hint={hints[code]} {...asked} />
        </div>
        {frame && <div data-who={seat}>{frame}</div>}
      </div>
    );
  return (
    <div className={`lone lone-${occasion === "birthdays" ? "star" : "home"}`} data-bare={way ? undefined : ""} data-who={seat}>
      {(frame || age) && (
        <div className="lone-frame">
          {frame}
          {age && <Stamp f={age} details={asked.details} tried={asked.tried} before="Turning" ask="age" />}
        </div>
      )}
      <Written
        f={field(occasion === "birthdays" ? "name" : "hosts")}
        kind="title"
        label={field(occasion === "birthdays" ? "name" : "hosts").label}
        quiet
        hint={occasion === "birthdays" ? hints[code] : familyHints[code]}
        {...asked}
      />
    </div>
  );
}
