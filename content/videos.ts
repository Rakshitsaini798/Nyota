/**
 * The two videos that are not templates. Templates are in templates.ts.
 *
 * To make one appear: put the file in public/videos/ and set its `src`,
 * for example  src: "/videos/hero.mp4". That is all that is needed.
 *
 * `poster` is optional: a still shown while the video loads.
 * `ratio` is "9:16" (upright) or "16:9" (wide) and reserves the right space.
 */
export type Video = {
  title: string;
  src: string;
  poster: string;
  ratio: "9:16" | "16:9";
};

export const videos = {
  hero: { title: "Hero video", src: "", poster: "", ratio: "9:16" },
  personalise: { title: "Personalised video", src: "", poster: "", ratio: "9:16" },
} satisfies Record<string, Video>;
