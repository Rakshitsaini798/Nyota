import { back, clamp, inOut, lerp, out, seg } from "../geom";
import { enter, pin, place, type Story, type Track } from "../scroll";
import { march } from "./march";

/** Every occasion unfolds from a different edge. Names stay flat and readable throughout. */
const folds: Record<string, [origin: string, (v: number) => string]> = {
  weddings: ["0% 50%", (v) => `rotateY(${(74 * (1 - v)).toFixed(2)}deg)`],
  engagements: ["50% 88%", (v) => `rotateX(${(80 * (1 - v)).toFixed(2)}deg)`],
  birthdays: ["50% 100%", (v) => `rotateX(${(84 * (1 - v)).toFixed(2)}deg) scale(${lerp(0.8, 1, v).toFixed(4)})`],
  housewarmings: ["0% 100%", (v) => `rotateY(${(78 * (1 - v)).toFixed(2)}deg)`],
  parties: ["50% 0%", (v) => `rotateX(${(-82 * (1 - v)).toFixed(2)}deg)`],
  anniversaries: ["50% 100%", (v) => `rotateX(${(78 * (1 - v)).toFixed(2)}deg)`],
};

/** The pop-up book. */
function book(section: HTMLElement): Track[] {
  const [stage, pages, tome, spread, leaf, door, festoon, cover] = [".b-stage", ".b-pages", ".b-tome", ".b-spread", ".b-leaf", "[data-door]", "[data-festoon]", "[data-cover]"].map((s) => section.querySelector<HTMLElement>(s)!);
  const scraps = [...section.querySelectorAll<SVGElement>("[data-scrap]")];
  const stands = [...section.querySelectorAll<HTMLElement>("[data-stand]")].map((el) => ({ el, depth: Number(el.dataset.depth), at: Number(el.dataset.at), x: 0, y: 0 }));
  const palace = stands[2];
  let eye = { x: 0, y: 0, cover: 1, k: 1 };
  return [
    {
      el: section,
      ...pin,
      rest: 0.44,
      fit({ vw, vh }) {
        const d = place(door, stage);
        eye = { x: d.x + d.w / 2, y: d.y + d.h * 0.62, cover: (Math.max(vw / d.w, (vh * 1.1) / d.h) + 1) * 1.7, k: d.w / 10.7 };
        for (const s of stands) {
          const r = place(s.el, stage);
          s.x = r.x + r.w / 2;
          s.y = r.y + r.h;
        }
      },
      draw(q) {
        // The cover swings open while the book lies back on the table
        const open = inOut(seg(q, 0, 0.24));
        const cam = 2.76 * inOut(seg(q, 0.45, 0.76));
        const near = (d: number) => (cam >= d - 0.16 ? 0 : d / (d - cam));
        const page = near(2.9);
        tome.style.transform = `translate3d(${(-10.5 * 2 * (1 - open) * eye.k).toFixed(1)}px, ${((page - 1) * 12 * eye.k).toFixed(1)}px, 0) scale(${page.toFixed(4)})`;
        tome.style.visibility = q > 0.8 ? "hidden" : "";
        spread.style.transform = `rotateX(${(67 * inOut(seg(q, 0.04, 0.28))).toFixed(2)}deg)`;
        // Past upright we see the inside of the cover, not its back
        cover.style.visibility = open > 0.499 ? "hidden" : "";
        leaf.style.transform = `rotateY(${(179.6 * (1 - open)).toFixed(2)}deg)`;
        for (const { el, depth, at, x, y } of stands) {
          const up = back(seg(q, 0.15 + at * 0.2, 0.26 + at * 0.2), 1.5);
          const s = near(depth);
          const seen = up > 0.004 && s > 0 && s < 6.4;
          el.style.visibility = seen ? "" : "hidden";
          if (!seen) continue;
          el.style.transform = `translate3d(${((x - eye.x) * (s - 1)).toFixed(1)}px, ${((y - eye.y) * (s - 1)).toFixed(1)}px, 0) scale(${s.toFixed(4)}) perspective(1400px) rotateX(${(86 * (1 - up)).toFixed(2)}deg)`;
        }
        // Light comes out of the door and becomes the wall of the next room
        const lit = seg(q, 0.27, 0.36);
        const s = near(palace.depth) || 6;
        const flood = inOut(seg(q, 0.55, 0.74));
        door.style.transform = `scale(${(s * lerp(1, eye.cover / 4, flood) * lerp(0.5, 1, lit)).toFixed(4)}, ${(s * lerp(1, eye.cover / 4, flood) * lit).toFixed(4)})`;
        door.style.visibility = lit > 0 ? "" : "hidden";
        const hung = back(seg(q, 0.2, 0.36), 1.2) - inOut(seg(q, 0.5, 0.66));
        festoon.style.transform = `translate3d(0, ${(-104 * (1 - hung)).toFixed(2)}%, 0)`;
        const fly = out(seg(q, 0.58, 1));
        scraps.forEach((el, i) => {
          // They fly up and out like a fan, leaving the lower half to the next heading
          const a = Math.PI * (1.06 + ((i * 0.618) % 1) * 0.88);
          const r = lerp(30, 330 + (i % 5) * 60, fly);
          el.setAttribute("transform", `translate(${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * 0.9).toFixed(1)}) rotate(${(i * 47 + fly * (i % 2 ? 260 : -220)).toFixed(1)}) scale(${lerp(0.2, 1, fly).toFixed(3)})`);
        });
        scraps[0].parentElement!.style.visibility = fly ? "" : "hidden";
      },
    },
    {
      el: section,
      from: [0, 1],
      to: [0, 0],
      draw(q) {
        pages.style.transform = `translateY(${((1 - out(q)) * 16 * eye.k).toFixed(1)}px) rotate(${(-13 * (1 - out(q))).toFixed(2)}deg)`;
      },
    },
  ];
}

export const story: Story = (root) => {
  const all = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const one = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const tracks: Track[] = [];

  // The hero comes apart in layers
  const hero = one(".b-hero");
  const words = all(".b-title span");
  const rays = all<SVGElement>("[data-ray]");
  const env = one(".b-env");
  tracks.push({
    el: hero,
    from: [0, 0],
    to: [1, 0],
    rest: 0,
    draw(q, { u, small }) {
      const far = small ? 5 : 11;
      words.forEach((w, i) => (w.style.transform = q ? `translate(${([0, 0.45, -0.1][i] * q * far * u).toFixed(1)}px, ${([-1, -0.7, -0.3][i] * q * far * u).toFixed(1)}px) rotate(${([-3, 3, -2][i] * q).toFixed(2)}deg)` : ""));
      // Each scalloped sheet turns and slides out a little further than the one above it
      rays.forEach((r, i) => r.setAttribute("transform", `translate(${(23 - q * (6 - i) * 2.4).toFixed(2)} ${(40 - q * (6 - i) * 1.8).toFixed(2)}) rotate(${(i * 9 + q * (i % 2 ? -26 : 22)).toFixed(2)}) scale(${(1 + q * 0.12 * (6 - i)).toFixed(4)})`));
      env.style.transform = `translateY(${(-q * (small ? 5 : 8) * u).toFixed(1)}px) rotate(${(q * 6).toFixed(2)}deg)`;
    },
  });

  tracks.push(...book(one(".b-book")));

  for (const [slug, [origin, turn]] of Object.entries(folds)) {
    const li = one(`.b-${slug}`);
    const art = [...li.querySelectorAll<HTMLElement>(".live > svg")];
    art.forEach((a) => (a.style.transformOrigin = origin));
    tracks.push({
      el: li,
      ...enter(0.42),
      draw(q) {
        const t = q >= 1 ? "" : `perspective(1500px) ${turn(back(seg(q, 0.1, 1), 1.1))}`;
        art.forEach((a) => (a.style.transform = t));
      },
    });
  }

  // Sheets of colour fan out ahead of the templates, and each video is dealt from its own side
  const templates = one(".b-templates");
  const sheets = all(".b-sweep i");
  tracks.push({
    el: templates,
    from: [0, 1.1],
    to: [0, 0.2],
    draw(q, { u, small }) {
      sheets.forEach((s, i) => (s.style.transform = `translate(${((q - 0.5) * [26, -34, 22][i] * u).toFixed(1)}px, ${((1 - Math.sin(clamp(q * 1.15) * Math.PI * 0.62)) * (small ? 12 : 4.6) * u * [1, 0.72, 0.42][i]).toFixed(1)}px)`));
    },
  });
  all(".b-tpl").forEach((li, i) => {
    tracks.push({
      el: li,
      ...enter(0.45),
      draw(q, { u, small }) {
        const v = 1 - back(q, 1.1);
        li.style.transform = v ? `translate(${([34, -26, 20][i] * v * (small ? 0.7 : 1) * u).toFixed(1)}px, ${(v * 8 * u).toFixed(1)}px) rotate(${([16, -18, 14][i] * v).toFixed(2)}deg)` : "";
      },
    });
  });

  // The street stands up and the baraat marches with the page
  const parade = one(".b-parade");
  const houses = all<SVGElement>("[data-house]");
  tracks.push({
    el: parade,
    from: [0, 0.8],
    to: [0, 0.16],
    draw: (q) => houses.forEach((h, i) => (h.style.transform = `perspective(1200px) rotateX(${(87 * (1 - back(seg(q, ((i * 2) % 5) * 0.12, 0.5 + ((i * 2) % 5) * 0.12), 1.6))).toFixed(2)}deg)`)),
  });
  tracks.push({ el: parade, from: [0, 1], to: [1, 0], rest: 0, draw: (q) => (march.at = q) });
  return tracks;
};
