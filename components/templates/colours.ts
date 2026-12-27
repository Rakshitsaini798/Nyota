import { type Template, templates } from "@/content/templates";

/** The flat colour that stands in for a video that does not exist yet, and the colour of the drawing on it. */
const colours = [
  { back: "#8e3b4e", line: "#f9c4c3" }, // wine
  { back: "#f9c4c3", line: "#8e3b4e" }, // soft pink
  { back: "#fbc9a8", line: "#7a2f41" }, // the hero's peach
  { back: "#4a2438", line: "#f9c4c3" }, // plum
  { back: "#f4a9ad", line: "#6b2b3b" }, // rose
  { back: "#b3304f", line: "#fbd9d8" }, // red
];

/** Every template keeps its colour, and the next one in the list always has another. */
export const colourOf = (t: Template) => colours[templates.findIndex((o) => o.slug === t.slug) % colours.length];
