/**
 * The two videos that are not templates. Templates are in templates.ts.
 *
 * To make one appear: put the file in public/videos/ and set its `src`,
 * for example  src: "/videos/hero.mp4". That is all that is needed.
 *
 * `poster` is optional: a still shown while the video loads.
 * Every video on this website is made for phones: 1080 x 1920 pixels, or the same shape in another size.
 */
export type Video = {
  title: string;
  src: string;
  poster: string;
};

export const videos = {
  hero: { title: "Hero video", src: "", poster: "" },
  personalise: { title: "Personalised video", src: "", poster: "" },
} satisfies Record<string, Video>;
