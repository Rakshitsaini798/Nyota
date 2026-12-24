import { back, inOut, lerp, out, seg } from "../geom";
import { enter, pass, type Story, type Track } from "../scroll";
import { book } from "./flip";
import { filmTracks } from "./stage";

/** Every occasion opens with its own film cut. Only the picture opens; names and links are always there. */
const cuts: Record<string, ((v: number) => string) | undefined> = {
  wipe: (v) => `inset(0 0 0 ${((1 - v) * 62).toFixed(2)}% round 22px)`,
  iris: (v) => `circle(${lerp(22, 74, v).toFixed(2)}% at 50% 50%)`,
  screen: (v) => `inset(0 0 ${((1 - v) * 58).toFixed(2)}% round 22px)`,
  letterbox: (v) => `inset(${((1 - v) * 40).toFixed(2)}% 0 round 22px)`,
  doors: (v) => `inset(0 ${((1 - v) * 34).toFixed(2)}% round 22px)`,
};

export const story: Story = (root) => {
  const tracks: Track[] = [...filmTracks(root)];
  const all = (s: string) => [...root.querySelectorAll<HTMLElement>(s)];

  for (const li of all("[data-open]")) {
    const shot = li.querySelector<HTMLElement>("[data-cut]")!;
    const cut = cuts[li.dataset.open!];
    if (!cut) {
      // The long reel slides along its own length. On a phone it is wider than the screen, so scrolling runs through all three scenes
      const reel = li.querySelector<HTMLElement>('[data-p="take"]')!;
      tracks.push({
        el: li,
        from: [0, 1],
        to: [1, 0.35],
        rest: 0.6,
        draw(q, { vw, u, small }) {
          const x = small ? -lerp(0, reel.offsetWidth - vw * 0.96, inOut(seg(q, 0.24, 0.86))) : (1 - out(seg(q, 0, 0.55))) * 34 * u;
          reel.style.transform = `translateX(${x.toFixed(1)}px)`;
        },
      });
      continue;
    }
    tracks.push({
      el: li,
      ...enter(0.46),
      draw(q) {
        shot.style.clipPath = q < 1 ? cut(inOut(seg(q, 0.12, 1))) : "";
      },
    });
  }

  for (const strip of all("[data-strip]")) {
    const way = Number(strip.dataset.strip);
    const holes = strip.querySelector<HTMLElement>("[data-holes]")!;
    tracks.push({
      el: strip.closest("section")!,
      ...pass,
      rest: 0.5,
      draw(q, { u, small }) {
        const run = small ? 0 : (q - 0.5) * way * 24 * u;
        strip.style.transform = `translateY(${run.toFixed(1)}px)`;
        // The holes run twice as far as the strip, like film being pulled through
        holes.style.transform = `translateY(${(run * 0.9).toFixed(1)}px)`;
      },
    });
  }
  for (const long of all("[data-long]")) {
    tracks.push({ el: long, ...pass, rest: 0.5, draw: (q, { small, u }) => small && ((long.firstElementChild as HTMLElement).style.transform = `translateY(${((q - 0.5) * 70 * u).toFixed(1)}px)`) });
  }
  for (const phone of all("[data-pocket]")) {
    tracks.push({
      el: phone,
      ...enter(0.5),
      draw(q, { u }) {
        phone.style.transform = `translateY(${((1 - out(q)) * 16 * u).toFixed(1)}px) rotate(${((1 - back(q, 1.4)) * 13).toFixed(2)}deg)`;
      },
    });
  }

  const flip = root.querySelector<HTMLElement>(".a-flip")!;
  const pages = book(flip);
  tracks.push({ el: flip, from: [0, 0.62], to: [1, 1.08], rest: 1, lag: 0.12, draw: pages.scroll });
  return tracks;
};
