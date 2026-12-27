import type { ChapterId } from "./chapters";
import type { LanguageCode } from "./languages";
import type { OccasionSlug } from "./occasions";

/**
 * Everything a customer can fill in on the Create page.
 *
 * `label` is the question, `part` the short name used in lists ("What you can change"),
 * `ask` the message when it is left empty. A field without `optional` has to be filled in.
 * `example` is shown inside the empty field, in the language chosen for the invitation.
 * `star` is for the names, which are written large. `full` says whose it is, where the label alone does not.
 */
export type FieldId = "first" | "second" | "family1" | "family2" | "name" | "age" | "title" | "hosts" | "years" | "date" | "time" | "venue" | "place" | "note";

export type Field = {
  id: FieldId;
  group: Exclude<ChapterId, "photos">;
  label: string;
  full?: string;
  part: string;
  ask: string;
  kind: "text" | "long" | "date" | "time" | "number";
  /** Most characters for words, highest value for a number. */
  max: number;
  optional?: true;
  star?: true;
  example?: Record<LanguageCode, string>;
};

const base = {
  first: {
    id: "first",
    group: "names",
    label: "First name",
    part: "Both names",
    ask: "Please add the first name.",
    kind: "text",
    max: 40,
    star: true,
    example: { en: "Meera", hi: "मीरा", mr: "मीरा" },
  },
  second: {
    id: "second",
    group: "names",
    label: "Second name",
    part: "Both names",
    ask: "Please add the second name.",
    kind: "text",
    max: 40,
    star: true,
    example: { en: "Arjun", hi: "अर्जुन", mr: "अर्जुन" },
  },
  family1: {
    id: "family1",
    group: "names",
    label: "Their family",
    full: "Family of the first name",
    part: "Both families",
    ask: "",
    kind: "text",
    max: 70,
    optional: true,
    example: { en: "Sunita and Rajesh Kulkarni", hi: "सुनीता और राजेश कुलकर्णी", mr: "सुनीता आणि राजेश कुलकर्णी" },
  },
  family2: {
    id: "family2",
    group: "names",
    label: "Their family",
    full: "Family of the second name",
    part: "Both families",
    ask: "",
    kind: "text",
    max: 70,
    optional: true,
    example: { en: "Kavita and Anil Deshpande", hi: "कविता और अनिल देशपांडे", mr: "कविता आणि अनिल देशपांडे" },
  },
  name: {
    id: "name",
    group: "names",
    label: "Their name",
    part: "The name",
    ask: "Please add the name of the birthday star.",
    kind: "text",
    max: 40,
    star: true,
    example: { en: "Aarav", hi: "आरव", mr: "आरव" },
  },
  age: { id: "age", group: "names", label: "Age they are turning", part: "Age", ask: "", kind: "number", max: 120, optional: true, example: { en: "6", hi: "6", mr: "६" } },
  title: {
    id: "title",
    group: "names",
    label: "Name of the party",
    part: "The party's name",
    ask: "Please give the party a name, so guests know what it is for.",
    kind: "text",
    max: 50,
    star: true,
    example: { en: "Diwali at home", hi: "दिवाली मिलन", mr: "दिवाळी फराळ" },
  },
  hosts: {
    id: "hosts",
    group: "names",
    label: "Hosted by",
    part: "Hosts",
    ask: "Please add who is hosting, so guests know who invited them.",
    kind: "text",
    max: 70,
    example: { en: "Priya and Kabir", hi: "प्रिया और कबीर", mr: "प्रिया आणि कबीर" },
  },
  years: {
    id: "years",
    group: "names",
    label: "Years together",
    part: "Years together",
    ask: "Please add how many years they have been together.",
    kind: "number",
    max: 80,
    example: { en: "25", hi: "25", mr: "२५" },
  },
  date: { id: "date", group: "day", label: "Date", part: "Date", ask: "Please choose a day, or type it like 20 Feb 2027.", kind: "date", max: 10 },
  time: { id: "time", group: "day", label: "Start time", part: "Time", ask: "Please choose a start time.", kind: "time", max: 5 },
  venue: {
    id: "venue",
    group: "place",
    label: "Venue",
    part: "Venue",
    ask: "Please add the venue, or its address.",
    kind: "text",
    max: 60,
    example: { en: "Gulmohar Garden", hi: "गुलमोहर गार्डन", mr: "गुलमोहर गार्डन" },
  },
  place: {
    id: "place",
    group: "place",
    label: "Area and city",
    part: "Area and city",
    ask: "",
    kind: "text",
    max: 50,
    optional: true,
    example: { en: "Kothrud, Pune", hi: "कोथरुड, पुणे", mr: "कोथरूड, पुणे" },
  },
  note: {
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
} satisfies Record<FieldId, Field>;

const rest: Field[] = [base.date, base.time, base.venue, base.place, base.note];

/** What each occasion asks for, in the order of the form. A template can use its own list instead. */
export const fieldsFor: Record<OccasionSlug, Field[]> = {
  weddings: [base.first, base.second, base.family1, base.family2, ...rest],
  engagements: [base.first, base.second, base.family1, base.family2, ...rest],
  birthdays: [base.name, base.age, ...rest],
  parties: [base.title, base.hosts, ...rest],
  housewarmings: [
    {
      ...base.hosts,
      label: "Your family’s name",
      part: "Your family's name",
      ask: "Please add your family’s name.",
      star: true,
      example: { en: "The Joshi family", hi: "जोशी परिवार", mr: "जोशी कुटुंब" },
    },
    base.date,
    base.time,
    {
      ...base.venue,
      label: "New address",
      part: "New address",
      ask: "Please add the new address.",
      example: { en: "Flat 12, Amaltas Society", hi: "फ़्लैट 12, अमलतास सोसाइटी", mr: "फ्लॅट १२, अमलतास सोसायटी" },
    },
    base.place,
    base.note,
  ],
  anniversaries: [base.first, base.second, base.years, { ...base.hosts, optional: true, example: { en: "Rohan and Isha", hi: "रोहन और ईशा", mr: "रोहन आणि ईशा" } }, ...rest],
};

/** The parts of an invitation without repeats: "Both names", "Both families", "Date"... */
export const partsOf = (fields: Field[], which: "all" | "needed" = "all") => [...new Set(fields.filter((f) => which === "all" || !f.optional).map((f) => f.part))];
