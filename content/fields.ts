import type { ChapterId } from "./chapters";
import type { LanguageCode } from "./languages";

/**
 * Everything a customer can fill in on the Create page.
 *
 * `label` is the question, `part` the short name used in lists ("What you can change"),
 * `ask` the message when it is left empty. A field without `optional` has to be filled in.
 * `example` is shown inside the empty field, in the language chosen for the invitation.
 * `star` is for the names, which are written large. The label of a person ("Bride") can be changed by the customer.
 */
export type FieldId = "first" | "second" | "family1" | "family2" | "note";
/** The questions about one event. They are asked once for each event (content/events.ts). */
export type EventFieldId = "name" | "date" | "time" | "venue" | "city";

export type Field<Id extends string = FieldId> = {
  id: Id;
  group: ChapterId;
  label: string;
  part: string;
  ask: string;
  kind: "text" | "long" | "date" | "time";
  /** Most characters. */
  max: number;
  optional?: true;
  star?: true;
  example?: Record<LanguageCode, string>;
};

/** What every design asks for once, in the order of the form. A template can use its own list instead. */
export const usual: Field[] = [
  {
    id: "first",
    group: "names",
    label: "Bride",
    part: "Both names",
    ask: "Please add this name.",
    kind: "text",
    max: 40,
    star: true,
    example: { en: "Meera", hi: "मीरा", mr: "मीरा" },
  },
  {
    id: "second",
    group: "names",
    label: "Groom",
    part: "Both names",
    ask: "Please add this name.",
    kind: "text",
    max: 40,
    star: true,
    example: { en: "Arjun", hi: "अर्जुन", mr: "अर्जुन" },
  },
  {
    id: "family1",
    group: "names",
    label: "Bride’s family",
    part: "Both families",
    ask: "",
    kind: "text",
    max: 70,
    optional: true,
    example: { en: "Sunita and Rajesh Kulkarni", hi: "सुनीता और राजेश कुलकर्णी", mr: "सुनीता आणि राजेश कुलकर्णी" },
  },
  {
    id: "family2",
    group: "names",
    label: "Groom’s family",
    part: "Both families",
    ask: "",
    kind: "text",
    max: 70,
    optional: true,
    example: { en: "Kavita and Anil Deshpande", hi: "कविता और अनिल देशपांडे", mr: "कविता आणि अनिल देशपांडे" },
  },
  {
    id: "note",
    group: "note",
    label: "Your note",
    part: "A line for your guests",
    ask: "",
    kind: "long",
    max: 90,
    optional: true,
    example: { en: "Your blessings mean the most to us.", hi: "आपका आशीर्वाद ही हमारा उपहार है।", mr: "आपले आशीर्वाद हीच आमची भेट." },
  },
];

/** What is asked for each event. `name` is only for an event the customer adds under a name of its own. */
export const eventFields: Record<EventFieldId, Field<EventFieldId>> = {
  name: { id: "name", group: "events", label: "Name of the event", part: "Name", ask: "Please give this event a name.", kind: "text", max: 24, example: { en: "Sangeet", hi: "संगीत", mr: "संगीत" } },
  date: { id: "date", group: "events", label: "Date", part: "Date", ask: "Please choose a day, or type it like 20 Feb 2027.", kind: "date", max: 10 },
  time: { id: "time", group: "events", label: "Start time", part: "Start time", ask: "", kind: "time", max: 5, optional: true },
  venue: {
    id: "venue",
    group: "events",
    label: "Venue",
    part: "Venue",
    ask: "Please add the venue, or its address.",
    kind: "text",
    max: 90,
    example: { en: "Gulmohar Garden", hi: "गुलमोहर गार्डन", mr: "गुलमोहर गार्डन" },
  },
  city: {
    id: "city",
    group: "events",
    label: "Area and city",
    part: "Area and city",
    ask: "",
    kind: "text",
    max: 60,
    optional: true,
    example: { en: "Kothrud, Pune", hi: "कोथरुड, पुणे", mr: "कोथरूड, पुणे" },
  },
};

const list: Field<string>[] = [...usual.filter((f) => f.group === "names"), eventFields.date, eventFields.time, eventFields.venue, eventFields.city, ...usual.filter((f) => f.group !== "names")];
/** The parts of an invitation without repeats: "Both names", "Both families", "Date"... */
export const partsOf = (which: "all" | "needed" = "all") => [...new Set(list.filter((f) => which === "all" || !f.optional).map((f) => f.part))];
