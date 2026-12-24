import { inOut, lerp, out, seg } from "../geom";
import { enter, pass, type Story, type Track } from "../scroll";
import { passage } from "./passage";

/** From the moon, down past the balconies, through the gate and out to the lake. */
export const story: Story = (root) => {
  const all = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const one = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const tracks: Track[] = [];

  // The moon goes down behind the palace while the hero's lanterns climb away
  const moon = one<SVGElement>(".c-moon");
  const letter = one(".c-env");
  const lights = all(".c-hero .c-lantern").map((el) => ({ el, z: Number(el.dataset.z) }));
  const city = one<SVGElement>("[data-city]");
  tracks.push({
    el: one(".c-hero"),
    from: [0, 0],
    to: [1, 0],
    rest: 0,
    draw(q, { u, small }) {
      moon.style.transform = `translateY(${(q * (small ? 62 : 44) * u).toFixed(1)}px)`;
      letter.style.transform = q ? `translateY(${(-q * (small ? 6 : 5) * u).toFixed(1)}px)` : "";
      for (const { el, z } of lights) el.style.translate = `${(q * z * (z > 0.8 ? 3 : -3) * u).toFixed(1)}px ${(-q * z * (small ? 24 : 15) * u).toFixed(1)}px`;
      city.setAttribute("transform", `translate(0 ${(26 * (1 - out(q))).toFixed(1)})`);
    },
  });

  // A lantern is let down past the balconies, and every window it passes is lit
  const palace = one(".c-palace");
  const guide = one(".c-guide");
  const windows = all<SVGElement>("[data-win]").map((el) => ({ el, y: Number(el.dataset.win), lit: Number(el.dataset.lit) }));
  tracks.push({
    el: palace,
    from: [0, 0.46],
    to: [1, 0.46],
    draw(q, { small }) {
      const y = q * 2190;
      if (!small) for (const w of windows) w.el.setAttribute("opacity", lerp(w.lit, 0.9, inOut(seg(y, w.y - 50, w.y + 70))).toFixed(3));
      guide.style.transform = `rotate(${(Math.sin(q * 34) * 5 * (1 - q)).toFixed(2)}deg)`;
    },
  });
  // Balconies stand proud of the wall, so they pass a little faster than it does
  for (const [slug, near] of [
    ["engagements", 5],
    ["birthdays", 7],
  ] as const) {
    const li = one(`.c-${slug}`);
    tracks.push({ el: li, ...pass, rest: 0.5, draw: (q, { u, small }) => (li.style.transform = small ? "" : `translateY(${((0.5 - q) * near * u).toFixed(1)}px)`) });
  }

  tracks.push(...passage(one(".c-hall")));

  // The screens come up out of the lake; light slides over the water both ways
  const [left, right] = all<SVGElement>(".c-ripples");
  tracks.push({
    el: one(".c-lake"),
    ...pass,
    draw(q, { u, small }) {
      const x = (q - 0.5) * (small ? 14 : 11) * u;
      left.style.transform = `translateX(${x.toFixed(1)}px)`;
      right.style.transform = `translateX(${(-x).toFixed(1)}px)`;
    },
  });
  for (const li of all(".c-tpl")) {
    const art = li.querySelector<HTMLElement>(".c-tpl-art")!;
    tracks.push({
      el: li,
      ...enter(0.36),
      draw(q) {
        const v = (1 - out(q)) * 64;
        art.style.transform = v ? `translateY(${v.toFixed(2)}%)` : "";
        art.style.clipPath = v ? `inset(-60% -60% ${v.toFixed(2)}% -60%)` : "";
      },
    });
  }

  // Lanterns leave the water and their reflections go down to meet them
  const names = one(".c-names");
  const mirror = one(".c-mirror");
  const plain = all(".c-far");
  const dips = all(".c-shore .c-dip");
  let air = 0;
  let deep = 0;
  tracks.push({
    el: one(".c-sky"),
    from: [0, 0.75],
    to: [1, 1],
    fit() {
      deep = mirror.offsetHeight;
      air = names.offsetHeight || one(".c-sky").offsetHeight - deep;
    },
    draw(q, { u, small }) {
      const lift = (list: Iterable<Element>, down: Iterable<Element>, from: number) => {
        const water = [...down] as HTMLElement[];
        [...list].forEach((n, i) => {
          const el = n as HTMLElement;
          const x = parseFloat(el.style.getPropertyValue("--lx"));
          const far = 1 - parseFloat(el.style.getPropertyValue("--ly")) / 100;
          const v = 1 - out(seg(q, from + ((i * 0.618) % 1) * 0.24, 0.76 + ((i * 0.618) % 1) * 0.24));
          // The wind brings them in from the right, clear of the words
          const drift = v * (small ? 10 : x < 60 ? 24 : 6) * u;
          el.style.translate = v ? `calc(-50% + ${drift.toFixed(1)}px) ${(v * far * air).toFixed(1)}px` : "";
          if (water[i]) water[i].style.translate = v ? `calc(-50% + ${drift.toFixed(1)}px) ${(-v * far * 0.7 * deep).toFixed(1)}px` : "";
        });
      };
      lift(names.children, mirror.children, 0.1);
      lift(plain, dips, 0);
    },
  });
  return tracks;
};
