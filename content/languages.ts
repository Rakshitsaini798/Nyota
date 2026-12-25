/** The languages an invitation can be made in. `own` is the language's name for itself. */
export const languages = [
  { slug: "english", name: "English", own: "English", code: "en" },
  { slug: "hindi", name: "Hindi", own: "हिन्दी", code: "hi" },
  { slug: "marathi", name: "Marathi", own: "मराठी", code: "mr" },
] as const;

export type Language = (typeof languages)[number]["slug"];
export type LanguageCode = (typeof languages)[number]["code"];

export const languageOf = (slug: Language) => languages.find((l) => l.slug === slug)!;

/** "English, Hindi" */
export const languageNames = (list: readonly Language[]) => list.map((l) => languageOf(l).name).join(", ");
