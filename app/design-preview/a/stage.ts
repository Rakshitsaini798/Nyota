import { all, trace, type Frame, type Setup } from "../engine";
import { back, clamp, inOut, lerp, out, seg } from "../geom";
import { place, type Track } from "../scroll";

/**
 * The stage of World A. Two things move it: the opening, which plays once by
 * itself, and the scroll. Both only change numbers here, and one function
 * draws them together, so they can never pull against each other.
 */
type Spot = { x: number; y: number; w: number };
type Layer = { el: HTMLElement; w: number; h: number };

const stages = new WeakMap<HTMLElement, ReturnType<typeof make>>();
const of = (root: HTMLElement) => stages.get(root) ?? stages.set(root, make(root)).get(root)!;

/** Pieces that lift off the card, back to front, and when each one goes. */
const lifts = [
  ["arch", 0.06, 0.4],
  ["garland", 0.12, 0.46],
  ["couple", 0.2, 0.5],
  ["names", 0.26, 0.52],
  ["date", 0.27, 0.52],
  ["venue", 0.27, 0.52],
  ["label", 0.3, 0.54],
  ["frame", 0.03, 0.42],
] as const;

function make(root: HTMLElement) {
  const layer = (n: string) => root.querySelector<HTMLElement>(`[data-l="${n}"]`)!;
  const many = (n: string) => [...root.querySelectorAll<HTMLElement>(`[data-l="${n}"]`)];
  const box: Record<string, Layer> = {};
  const spot: Record<string, Spot> = {};
  const [rose, gold] = many("disc");
  const [words, talk, wingL, wingR, card, flapL, flapR, floor, pot, camera, phone, bar, fill, knob] = ["words", "talk", "wing-l", "wing-r", "card", "flap-l", "flap-r", "floor", "pot", "camera", "phone", "bar", "fill", "knob"].map(layer);
  const ticks = many("tick").map((el) => ({ el, at: Number(el.dataset.at) }));
  const says = [...root.querySelectorAll<HTMLElement>(".a-phone-box [data-say]")];
  const reels = all(root, "reel");
  const rings = all(root, "ringing");
  const s = { q: 0, p: 0, amp: 0, t: 0, x: 0.5, y: 0.5, vw: 1, vh: 1, span: 1 };

  const fit = () => {
    s.vw = root.offsetWidth;
    s.vh = root.offsetHeight;
    s.span = root.parentElement!.offsetHeight - s.vh;
    for (const [n] of lifts) box[n] = { el: layer(n), w: layer(n).offsetWidth, h: layer(n).offsetHeight };
    box.card = { el: card, w: card.offsetWidth, h: card.offsetHeight };
    root.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
      const r = place(el, root);
      spot[el.dataset.spot!] = { x: r.x + r.w / 2, y: r.y + r.h / 2, w: r.w };
    });
  };

  const put = ({ el, w, h }: Layer, x: number, y: number, k: number, tilt: number, turn = 0) => {
    el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0) scale(${k.toFixed(4)})${turn ? ` rotate(${turn.toFixed(2)}deg)` : ""}${tilt > 0.05 ? ` perspective(1300px) rotateY(${tilt.toFixed(2)}deg)` : ""}`;
  };
  const show = (el: HTMLElement, v: number) => {
    el.style.opacity = v.toFixed(3);
    el.style.visibility = v <= 0.002 ? "hidden" : "";
  };

  const draw = () => {
    if (!box.card) fit();
    const { q, p, amp, t, x, y, vw, vh } = s;
    const film = inOut(seg(q, 0.03, 0.42));
    const land = inOut(seg(q, 0.65, 0.87));
    const lean = (x - 0.5) * amp * (1 - film);
    const rise = (y - 0.5) * amp * (1 - film);

    // The words leave exactly as fast as the page scrolls
    words.style.transform = `translateY(${(-q * s.span).toFixed(1)}px)`;

    // The card opens its two doors, then drops away once everything has left it
    const c0 = spot["card-0"];
    const gone = inOut(seg(q, 0.24, 0.5));
    put(box.card, c0.x - lean * 16, c0.y + gone * vh * 1.1 - rise * 8, c0.w / box.card.w, 20 * (1 - film) + lean * 8, gone * -16);
    show(card, gone >= 1 ? 0 : 1);
    const open = out(seg(p, 0, 0.5));
    flapL.style.transform = `perspective(900px) rotateY(${(-118 * open).toFixed(1)}deg)`;
    flapR.style.transform = `perspective(900px) rotateY(${(150 * open).toFixed(1)}deg)`;

    lifts.forEach(([n, a, b], i) => {
      const L = box[n];
      const from = spot[`${n}-0`];
      const to = spot[`${n}-1`];
      const up = back(seg(p, 0.2 + i * 0.05, 0.62 + i * 0.05), 1.1);
      const go = inOut(seg(q, a, b));
      const depth = (i < 3 ? i + 1 : n === "frame" ? 5 : 1) * 1;
      let px = lerp(lerp(c0.x, from.x, up), to.x, go) + lean * 14 * depth;
      let py = lerp(lerp(c0.y, from.y, up), to.y, go) + rise * 10 * depth;
      let w = lerp(from.w * lerp(0.86, 1, up), to.w, go);
      // Details take a curved way across, like something carried by hand
      if (i > 2 && n !== "frame") py += Math.sin(go * Math.PI) * vh * (n === "names" ? 0.12 : -0.09);
      if (n === "frame") {
        const end = spot["frame-2"];
        px = lerp(px, end.x, land);
        py = lerp(py, end.y, land);
        w = lerp(w, end.w, land);
        py += Math.sin(t * 1.3) * 5 * amp * (1 - film);
      } else {
        // The set is struck: garlands up, everything else down
        const off = inOut(seg(q, 0.63 + (i % 4) * 0.02, 0.79 + (i % 4) * 0.02));
        py += off * vh * (n === "garland" ? -0.6 : 1.15);
        if (n === "couple") py -= Math.abs(Math.sin(q * 60)) * vh * 0.008 * Math.sin(go * Math.PI);
        // The label steps aside while it travels, so it never crosses a name
        show(L.el, off >= 1 ? 0 : clamp(p * 6) * (n === "label" ? clamp(Math.abs(go - 0.5) * 5 - 1.5) : 1));
      }
      put(L, px, py, w / L.w, (20 + lean * 10) * (1 - go) * up);
    });

    // The left side waits until the words have scrolled off it
    const strike = inOut(seg(q, 0.64, 0.8));
    wingL.style.transform = `translate3d(${(-104 * (1 - out(seg(q, 0.26, 0.5)) + strike)).toFixed(2)}%, 0, 0)`;
    wingR.style.transform = `translate3d(${(104 * (1 - out(seg(q, 0.12, 0.42)) + strike)).toFixed(2)}%, 0, 0) scaleX(-1)`;
    const deck = out(seg(q, 0.12, 0.36)) - inOut(seg(q, 0.66, 0.82));
    floor.style.transform = `translate3d(0, ${(110 * (1 - deck)).toFixed(2)}%, 0)`;
    const roll = out(seg(q, 0.24, 0.52)) - inOut(seg(q, 0.62, 0.77));
    camera.style.transform = `translate3d(${(vw * 0.6 * (1 - roll)).toFixed(1)}px, 0, 0)`;
    pot.style.transform = `translate3d(0, ${(vh * 0.6 * (1 - roll)).toFixed(1)}px, 0)`;
    for (const el of [wingL, wingR, floor, camera, pot]) el.style.visibility = q > 0.08 && q < 0.84 ? "" : "hidden";
    reels.forEach((r, i) => r.setAttribute("transform", `rotate(${(q * 1500 * (i ? 1.25 : 1) + t * 20 * amp).toFixed(1)})`));

    // Two circles of colour open like a lens: rose for the set, gold for the arrival
    const f0 = spot["frame-0"];
    const f1 = spot["frame-1"];
    const size = rose.offsetWidth;
    const cover = (Math.hypot(vw, vh) * 1.06) / size;
    const iris = inOut(seg(q, 0.06, 0.44));
    rose.style.transform = `translate3d(${(lerp(f0.x, vw / 2, iris) - size / 2 - lean * 20).toFixed(1)}px, ${(lerp(f0.y, vh / 2, iris) - size / 2).toFixed(1)}px, 0) scale(${(lerp(0.4, 1, out(seg(p, 0, 0.7))) * lerp(1, cover, iris)).toFixed(4)})`;
    const next = inOut(seg(q, 0.63, 0.86));
    gold.style.transform = `translate3d(${(lerp(f1.x, vw / 2, next) - size / 2).toFixed(1)}px, ${(lerp(f1.y, vh / 2, next) - size / 2).toFixed(1)}px, 0) scale(${(cover * next).toFixed(4)})`;
    gold.style.visibility = next ? "" : "hidden";

    // The film plays along with the scroll
    const run = clamp(0.06 + seg(q, 0.05, 0.63) * 0.94 + amp * (1 - film) * 0.12 * (0.5 - 0.5 * Math.cos(t * 1.1)));
    fill.style.transform = `scaleX(${run.toFixed(4)})`;
    knob.style.transform = `translateX(${(run * 100).toFixed(2)}%)`;
    ticks.forEach(({ el, at }) => el.toggleAttribute("data-lit", run >= at));
    show(bar, 1 - seg(q, 0.63, 0.7));

    phone.style.transform = `translate3d(0, ${(vh * 1.1 * (1 - out(seg(q, 0.63, 0.86)))).toFixed(1)}px, 0) rotate(${(7 * (1 - seg(q, 0.63, 0.86))).toFixed(2)}deg)`;
    phone.style.visibility = q > 0.62 ? "" : "hidden";
    says.forEach((el, i) => {
      if (i === 1) return;
      const k = back(seg(q, [0.8, 0, 0.88, 0.93][i], [0.87, 0, 0.94, 0.99][i]), 1.6);
      el.style.transform = `scale(${Math.max(0.001, k).toFixed(3)})`;
    });
    rings.forEach((r, i) => trace(r, clamp(seg(q, 0.84 + (i % 2) * 0.03, 0.92 + (i % 2) * 0.03))));
    const say = out(seg(q, 0.76, 0.9));
    talk.style.transform = `translate3d(0, ${(vh * 0.07 * (1 - say)).toFixed(1)}px, 0)`;
    show(talk, say);
  };

  return {
    fit,
    scroll(q: number) {
      s.q = q;
      draw();
    },
    play({ p, amp, t, x, y }: Frame) {
      Object.assign(s, { p, amp, t, x, y });
      draw();
    },
  };
}

/** The opening and the answer to the pointer. */
export const film: Setup = (root) => {
  const stage = of(root);
  return (f) => stage.play(f);
};

/** The scroll. */
export const filmTracks = (root: HTMLElement): Track[] => {
  const section = root.querySelector<HTMLElement>(".a-film")!;
  const el = section.querySelector<HTMLElement>(".a-stage")!;
  const stage = of(el);
  return [
    { el: section, from: [0, 0], to: [1, 1], draw: stage.scroll, fit: stage.fit, rest: 0 },
    {
      el: section,
      from: [1, 1],
      to: [1, 0.1],
      rest: 0,
      draw: (q, { u }) => {
        // On its way out the whole scene shrinks to one frame of film
        const k = out(q);
        el.style.clipPath = q ? `inset(0 ${(k * 5 * u).toFixed(1)}px ${(k * 3 * u).toFixed(1)}px round ${(k * 4 * u).toFixed(1)}px)` : "";
      },
    },
  ];
};
