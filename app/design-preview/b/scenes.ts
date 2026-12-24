import { march } from "./march";
import { all, Bits, fade, move, num, one, pick, rand, trace, type Bit, type El, type Setup } from "../engine";
import { back, clamp, inOut, lerp, out, ring, rope, seg } from "../geom";
import { paper } from "./art";

/** World B pops, unfolds and bursts. Paper overshoots, then snaps flat. */

/** Hangs a garland: `open` drops it from gathered to full, `sway` swings it. */
function garland(el: El) {
  const [ax, ay, bx, by, sag, rest] = ["ax", "ay", "bx", "by", "sag", "rest"].map((k) => num(el, k));
  const kids = [...el.children];
  const n = kids.length - 1;
  return (open: number, sway: number, t: number, phase = 0) => {
    kids.forEach((k, i) => {
      const u = i / n;
      const m = 4 * u * (1 - u);
      const [x, y] = rope(ax, ay, bx, by, sag * lerp(rest, 1, open), u);
      const dx = Math.sin(t * 2.3 + phase + u * 1.3) * sway * m;
      const dy = Math.cos(t * 1.9 + phase) * sway * 0.22 * m;
      k.setAttribute("transform", `translate(${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)})`);
    });
  };
}

const scraps = [paper.pink, paper.gold, paper.aqua, paper.lemon, paper.coral, paper.lilac, paper.cream];

const scrap = (g: CanvasRenderingContext2D, b: Bit) => {
  g.scale(1, Math.cos(b.life * 9 + b.k * 7));
  g.fillStyle = b.c;
  const s = b.s;
  g.beginPath();
  if (b.k < 0.4) g.rect(-s, -s * 0.55, s * 2, s * 1.1);
  else if (b.k < 0.7) {
    g.moveTo(0, -s);
    g.lineTo(s, s * 0.8);
    g.lineTo(-s, s * 0.8);
  } else for (let i = 0; i < 8; i++) g.lineTo(Math.cos((i / 8) * 6.283) * s * 0.9, Math.sin((i / 8) * 6.283) * s * 0.9);
  g.fill();
};

/** Paper scraps: one burst as the effect lands, then a light scatter while it is held. */
function scatter(root: HTMLElement, at: number, count: number, cx: number, cy: number, power: number, perSecond = 10) {
  const bits = new Bits(root.querySelector<HTMLCanvasElement>('canvas[data-p="fx"]')!, scrap, { gravity: 620, drag: 1.5, sway: 260 });
  let before = 0;
  return (p: number, amp: number, t: number, dt: number, live: boolean) => {
    if (live && dt && before < at && p >= at) {
      const [w, h] = bits.size();
      const k = Math.min(1.25, Math.max(0.5, w / 700)) * power;
      for (let i = 0; i < count; i++) {
        const a = rand(-Math.PI * 0.96, -Math.PI * 0.04);
        const v = rand(240, 820) * k;
        bits.add({ x: cx * w + rand(-20, 20), y: cy * h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: rand(5, 13), max: rand(1.1, 2.1), c: pick(scraps) });
      }
    }
    before = p;
    if (live && amp > 0.4) {
      const [w, h] = bits.size();
      bits.every(dt, perSecond, () => ({ x: rand(0.1, 0.9) * w, y: rand(0, 0.2) * h, vy: 40, vx: rand(-60, 60), s: rand(4, 10), max: rand(1.4, 2.2), c: pick(scraps) }));
    }
    return bits.step(dt, t);
  };
}

/** Unfolds the three layers of a paper flower. */
const unfold = (el: Element) => {
  const layers = all(el, "layer");
  return (k: (i: number) => number, spin: number) =>
    layers.forEach((l, i) => {
      const v = k(i);
      l.setAttribute("transform", `rotate(${(lerp(i % 2 ? 60 : -60, 0, v) + spin * (i % 2 ? -1 : 1)).toFixed(2)}) scale(${lerp(0.7, 1, v).toFixed(4)})`);
    });
};

const weddings: Setup = (root) => {
  const rings = all(root, "ring");
  const spikes = one(root, "spikes");
  const ropes = all(root, "garland").map(garland);
  const knots = all(root, "knot").map((el) => ({ el, open: unfold(el) }));
  const throwBits = scatter(root, 0.3, 54, 0.5, 0.5, 1.15, 16);
  return ({ p, amp, t, dt, live }) => {
    rings.forEach((r, i) => {
      const k = back(seg(p, (5 - i) * 0.05, 0.6 + (5 - i) * 0.06), 2.6);
      const dir = i % 2 ? 1 : -1;
      move(r, 0, 0, dir * (26 * k + Math.sin(t * 0.9 + i) * 7 * amp), lerp(0.9, 1.03, k) + Math.sin(t * 3 + i) * 0.008 * amp);
    });
    move(spikes, 500, 450, 14 * out(p) + t * 6 * amp * 0 + Math.sin(t * 0.7) * 6 * amp, lerp(0.84, 1.13, back(seg(p, 0.1, 0.9), 2.4)));
    ropes.forEach((r, i) => r(ring(seg(p, i * 0.06, 0.94)), amp * 14, t * 1.3, i * 2));
    knots.forEach(({ el, open }, i) => {
      const k = back(seg(p, 0.08 + i * 0.09, 0.7 + i * 0.1), 2.4);
      move(el, 0, 0, 0, lerp(0.74, 1.12, k));
      open((l) => back(seg(p, 0.08 + i * 0.09 + l * 0.08, 0.66 + i * 0.09 + l * 0.08), 2), Math.sin(t * 1.4 + i) * 6 * amp);
    });
    return throwBits(p, amp, t, dt, live);
  };
};

const engagements: Setup = (root) => {
  const slats = all(root, "slat").map((el) => ({ el, u: num(el, "u") }));
  const [a, b, over, glint] = ["ring-a", "ring-b", "ring-over", "glint"].map((n) => one(root, n));
  const throwBits = scatter(root, 0.62, 26, 0.5, 0.72, 0.85, 5);
  return ({ p, amp, t, dt, live }) => {
    slats.forEach(({ el, u }) => {
      const k = back(seg(p, Math.abs(u) * 0.12, 0.72 + Math.abs(u) * 0.2), 1.9);
      el.setAttribute("transform", `rotate(${(lerp(u * 24, u * 86, k) + Math.sin(t * 2 + u * 3) * 2.4 * amp).toFixed(2)}) scale(${lerp(0.9, 1, k).toFixed(3)})`);
    });
    // The rings swing apart a little, then clap together
    const wind = Math.sin(seg(p, 0, 0.34) * Math.PI) * 24;
    const k = back(seg(p, 0.22, 0.74), 2.6);
    const hit = Math.sin(seg(p, 0.5, 0.86) * Math.PI) * 0.1;
    const xa = lerp(226, 286, k) - wind;
    const xb = lerp(474, 414, k) + wind;
    move(a, xa, 0, lerp(-40, 0, k), 1 - hit, 1 + hit);
    move(b, xb, 0, lerp(40, Math.sin(t * 2.6) * 3 * amp, k), 1 - hit, 1 + hit);
    move(over, xa, 0, 0, 1 - hit, 1 + hit);
    fade(over, p > 0.46 ? 1 : 0);
    const w = -1.4 + t * 1.7;
    const s = back(seg(p, 0.6, 0.95), 3) * (0.8 + 0.35 * Math.sin(t * 8) * amp);
    move(glint, p < 1 ? 414 : 414 + Math.cos(w) * 92 * amp + (1 - amp) * 0, p < 1 ? -92 : Math.sin(w) * 92, t * 90, Math.max(0.001, s));
    return throwBits(p, amp, t, dt, live);
  };
};

const birthdays: Setup = (root) => {
  const tiers = all(root, "tier");
  const candles = all(root, "candle").map((el) => ({ el, flame: one(el, "flame") }));
  const ribbons = all(root, "ribbon");
  const plate = one(root, "plate");
  const throwBits = scatter(root, 0.52, 60, 0.5, 0.34, 1.1, 14);
  const hop = (p: number, i: number) => {
    const u = seg(p, i * 0.09, 0.5 + i * 0.09);
    return { y: -Math.sin(u * Math.PI) * (26 + i * 26), q: Math.sin(seg(p, 0.42 + i * 0.09, 0.72 + i * 0.09) * Math.PI) * 0.11 };
  };
  return ({ p, amp, t, dt, live }) => {
    const bases = [472, 356, 252];
    tiers.forEach((el, i) => {
      const { y, q } = hop(p, i);
      const beat = Math.abs(Math.sin(t * 4 + i * 0.5)) * 5 * amp * (i + 1);
      el.setAttribute("transform", `translate(251 ${(bases[i] + y - beat).toFixed(2)}) scale(${(1 + q).toFixed(3)} ${(1 - q).toFixed(3)}) translate(-251 ${-bases[i]})`);
    });
    const top = hop(p, 2);
    const beat = Math.abs(Math.sin(t * 4 + 1)) * 15 * amp;
    candles.forEach(({ el, flame }, i) => {
      el.setAttribute("transform", `translate(0 ${(top.y * 1.25 - beat + top.q * 90).toFixed(2)})`);
      const s = back(seg(p, 0.3 + i * 0.13, 0.52 + i * 0.13), 3.4);
      move(flame, 0, 0, Math.sin(t * 9 + i * 2) * 8 * amp, Math.max(0.001, s), Math.max(0.001, s * (1 + Math.sin(t * 13 + i) * 0.13 * amp)));
    });
    ribbons.forEach((r, i) => trace(r, inOut(seg(p, 0.1 + i * 0.08, 0.95))));
    move(plate, 0, 0, 0, 1);
    plate.setAttribute("transform", `translate(250 300) rotate(${(20 * out(p) + Math.sin(t) * 8 * amp).toFixed(2)}) scale(${lerp(0.82, 1.1, back(p, 2.4)).toFixed(3)}) translate(-250 -300)`);
    return throwBits(p, amp, t, dt, live);
  };
};

const parties: Setup = (root) => {
  const bulbs = all(root, "bulb").map((el) => ({ el, on: one(el, "on"), shine: one(el, "shine") }));
  const beams = all(root, "beam");
  const facets = all(root, "facet").map((el) => ({ el, i: num(el, "i"), c: "" }));
  const [night, ball] = ["night", "ball"].map((n) => one(root, n));
  const wires = all(root, "wire");
  const lit = [paper.lemon, paper.pink, paper.aqua, paper.cream, paper.lilac, paper.gold];
  const throwBits = scatter(root, 0.7, 44, 0.76, 0.5, 1, 12);
  return ({ p, amp, t, x, y, dt, live }) => {
    fade(night, out(seg(p, 0, 0.55)));
    wires.forEach((w) => (w.style.stroke = p > 0.3 ? paper.lilac : ""));
    bulbs.forEach(({ el, on, shine }, i) => {
      const k = seg(p, i * 0.055, 0.24 + i * 0.055);
      move(el, 0, 0, Math.sin(t * 2.2 + i) * 9 * amp + Math.sin(k * Math.PI) * 16 * (i % 2 ? 1 : -1), 1 + Math.sin(k * Math.PI) * 0.35);
      fade(on, k > 0.4 ? 1 : 0);
      fade(shine, k * (0.75 + 0.25 * Math.sin(t * 5 + i * 2)));
      move(shine, 0, 42, t * 40 * (i % 2 ? 1 : -1), Math.max(0.01, back(k, 3)));
    });
    beams.forEach((b, i) => {
      const bx = [260, 660, 1060][i];
      const aim = Math.atan2(bx - x * 1300, Math.max(120, y * 760)) * (180 / Math.PI);
      b.setAttribute("transform", `translate(${bx} -20) rotate(${lerp(i * 18 - 18, clamp(aim, -62, 62), out(p)).toFixed(2)}) scale(${lerp(0.2, 1, out(p)).toFixed(3)} 1)`);
      fade(b, 0.3 * out(seg(p, 0.2 + i * 0.12, 0.7 + i * 0.12)));
    });
    move(ball, 0, Math.sin(t * 2) * 6 * amp, Math.sin(t * 0.9) * 6 * amp, lerp(0.94, 1.06, back(p, 2.6)));
    const step = Math.floor(t * 5);
    facets.forEach((f) => {
      const c = p < 0.25 ? "" : lit[(f.i + step) % lit.length];
      if (c !== f.c) f.el.style.fill = f.c = c;
    });
    return throwBits(p, amp, t, dt, live);
  };
};

const housewarmings: Setup = (root) => {
  const doors = all(root, "door").map((el) => ({ el, side: num(el, "side") }));
  const rays = all(root, "ray").map((el) => ({ el, a: num(el, "a") }));
  const flags = all(root, "flag");
  const flames = all(root, "flame");
  const sun = one(root, "sun");
  const throwBits = scatter(root, 0.45, 26, 0.5, 0.7, 0.8, 6);
  return ({ p, amp, t, dt, live }) => {
    const open = back(seg(p, 0, 0.6), 1.6);
    doors.forEach(({ el, side }) => el.setAttribute("transform", `translate(${side < 0 ? 186 : 414} 0) skewY(${(side * -16 * open).toFixed(2)}) scale(${lerp(1, 0.24, open).toFixed(3)} 1)`));
    rays.forEach(({ el, a }, i) => {
      const k = back(seg(p, 0.16 + Math.abs(i - 4) * 0.05, 0.66 + Math.abs(i - 4) * 0.08), 1.8);
      el.setAttribute("transform", `rotate(${(a * k + Math.sin(t * 1.2 + i) * 2.4 * amp).toFixed(2)}) scale(${lerp(0.3, 1, k).toFixed(3)} ${Math.max(0.01, k * (1 + Math.sin(t * 2 + i * 1.7) * 0.04 * amp)).toFixed(3)})`);
    });
    move(sun, 300, lerp(790, 540, back(seg(p, 0.12, 0.8), 1.9)), t * 14, 1);
    flags.forEach((f, i) => move(f, 0, 0, Math.sin(t * 3.4 + i * 0.8) * 16 * amp + Math.sin(p * Math.PI * 2 + i * 0.4) * 16 * (1 - p), 1));
    flames.forEach((f, i) => {
      const k = back(seg(p, 0.08 + i * 0.1, 0.46 + i * 0.1), 3.2);
      const s = lerp(0.42, 1.2, k);
      move(f, 0, 0, Math.sin(t * 8 + i * 2) * 10 * amp, s, s * (1 + Math.sin(t * 12 + i * 3) * 0.14 * amp));
    });
    return throwBits(p, amp, t, dt, live);
  };
};

const anniversaries: Setup = (root) => {
  const stems = all(root, "stem");
  const sprigs = all(root, "sprig").map((el) => ({ el, at: num(el, "at") }));
  const heads = [...all(root, "head"), ...all(root, "small")].map((el) => ({ el, open: unfold(el) }));
  const throwBits = scatter(root, 0.74, 40, 0.5, 0.3, 1, 8);
  return ({ p, amp, t, dt, live }) => {
    const grow = lerp(0.46, 1, inOut(seg(p, 0, 0.72)));
    stems.forEach((s) => trace(s, grow));
    sprigs.forEach(({ el, at }, i) => {
      const k = back(seg(grow, at + 0.06, at + 0.24), 2.8);
      move(el, 0, 0, Math.sin(t * 2.4 + i) * 6 * amp, Math.max(0.001, k));
    });
    heads.forEach(({ el, open }, i) => {
      const big = i < 2;
      const from = big ? 0.4 + i * 0.1 : 0.1 + (i - 2) * 0.12;
      const k = back(seg(p, from, from + 0.46), 2.2);
      // Resting flowers wait low behind the hill
      const [dx, dy] = big ? [[70, 270], [-90, 330]][i] : [0, 90];
      move(el, dx * (1 - k), dy * (1 - k), lerp(i % 2 ? 40 : -40, 0, k), lerp(big ? 0.6 : 0.62, 1, k));
      open((l) => back(seg(p, from + l * 0.07, from + 0.4 + l * 0.07), 1.8), Math.sin(t * 1.3 + i) * 7 * amp);
    });
    return throwBits(p, amp, t, dt, live);
  };
};

const hero: Setup = (root) => {
  const flap = one(root, "flap");
  const letter = root.querySelector<HTMLElement>('[data-p="letter"]')!;
  const blooms = all(root, "bloom").map((el) => ({ el, open: unfold(el), at: num(el, "at"), dx: num(el, "dx"), dy: num(el, "dy") }));
  const sprigs = all(root, "sprig").map((el) => ({ el, at: num(el, "at"), a: num(el, "a") }));
  const throwBits = scatter(root, 0.42, 60, 0.5, 0.42, 1.2, 7);
  return ({ p, amp, t, dt, x, live }) => {
    flap.setAttribute("transform", `translate(0 480) scale(1 ${lerp(-0.5, 1, back(seg(p, 0, 0.4), 1.8)).toFixed(3)}) translate(0 -480)`);
    letter.style.transform = `translateY(${(-2.2 * amp).toFixed(2)}%) rotate(${((x - 0.5) * -4 * amp).toFixed(2)}deg)`;
    blooms.forEach(({ el, open, at, dx, dy }, i) => {
      const k = back(seg(p, at, at + 0.44), 1.9);
      move(el, dx * (1 - k), dy * (1 - k), lerp(120, 0, k) + Math.sin(t * 1.6 + i * 2) * 8 * amp, Math.max(0.001, k * (1 + 0.05 * amp * Math.sin(t * 3 + i))));
      open((l) => back(seg(p, at + 0.05 + l * 0.06, at + 0.46 + l * 0.06), 1.6), Math.sin(t * 1.2 + i) * 8 * amp);
    });
    sprigs.forEach(({ el, at, a }, i) => {
      const k = back(seg(p, at, at + 0.34), 2.4);
      move(el, 0, 0, lerp(a, 0, k) + Math.sin(t * 2.2 + i) * 6 * amp, Math.max(0.001, k));
    });
    return throwBits(p, amp, t, dt, live);
  };
};

const template: Setup = (root) => {
  const sheets = all(root, "sheet");
  const blooms = all(root, "bloom").map((el) => ({ el, open: unfold(el) }));
  const throwBits = scatter(root, 0.4, 30, 0.5, 0.5, 1, 4);
  return ({ p, amp, t, dt, live }) => {
    sheets.forEach((s, i) => move(s, 0, 0, back(seg(p, i * 0.08, 0.7 + i * 0.1), 2.6) * [7, -6, 11][i % 3] + Math.sin(t * 1.6 + i * 2) * 1.6 * amp, lerp(1, 1.035, back(p, 2.6))));
    blooms.forEach(({ el, open }, i) => {
      const k = back(seg(p, i * 0.09, 0.66 + i * 0.09), 2.6);
      move(el, 0, 0, lerp(-50, 0, k) + Math.sin(t * 1.5 + i) * 7 * amp, lerp(0.66, 1.14, k));
      open((l) => back(seg(p, i * 0.09 + l * 0.08, 0.6 + i * 0.09 + l * 0.08), 2), 0);
    });
    return throwBits(p, amp, t, dt, live);
  };
};

/** The procession. Each puppet has its own joints; the crowd speeds up as the pointer moves right. */
const parade: Setup = (root) => {
  const acts = [...root.querySelectorAll<HTMLElement>("[data-act]")].map((el) => ({
    el,
    kind: el.dataset.act!,
    at: Number(el.dataset.at),
    legs: all(el, "leg").map((l) => ({ l, k: num(l, "k"), x: num(l, "x"), y: num(l, "y") })),
    parts: (n: string) => all(el, n),
    trunk: all(el, "trunk"),
    ear: one(el, "ear"),
    nod: one(el, "nod"),
    post: one(el, "post"),
    tail: one(el, "tail"),
    twirl: one(el, "twirl"),
    tassels: all(el, "tassel"),
    shake: one(el, "shake"),
    sticks: all(el, "stick").map((s) => ({ s, k: num(s, "k") })),
    toot: one(el, "toot"),
    note: one(el, "note"),
  }));
  const loop = Number(root.dataset.loop);
  let walk = 0;
  return ({ amp, t, x, dt }) => {
    walk += dt * amp * lerp(0.7, 1.7, x);
    const u = root.offsetWidth / 100;
    const gone = walk + march.at * 7;
    const beat = gone * 5.2;
    acts.forEach((a, i) => {
      const at = ((a.at + gone * 7 + 60) % loop) - 60;
      const bob = Math.abs(Math.sin(beat + i * 0.9)) * 1.3;
      a.el.style.transform = `translate(${(at * u).toFixed(1)}px, ${(-bob * u).toFixed(1)}px) rotate(${(Math.sin(beat + i) * (a.kind === "elephant" ? 0.8 : 3)).toFixed(2)}deg)`;
      a.legs.forEach(({ l, k, x: lx, y: ly }) => l.setAttribute("transform", `rotate(${(Math.sin(beat + k * Math.PI * 2) * 15).toFixed(2)} ${lx} ${ly})`));
      a.trunk.forEach((q) => q.setAttribute("transform", `rotate(${(Math.sin(beat * 0.5) * 9 - 5).toFixed(2)} 652 300)`));
      a.ear?.setAttribute("transform", `translate(540 270) scale(${(0.9 + Math.sin(beat * 0.7) * 0.13).toFixed(3)} 1) translate(-540 -270)`);
      a.nod?.setAttribute("transform", `rotate(${(Math.sin(beat) * 2.4).toFixed(2)} 540 280)`);
      a.post?.setAttribute("transform", `rotate(${(Math.sin(beat + 1) * 5).toFixed(2)} 340 86)`);
      a.tail?.setAttribute("transform", `rotate(${(Math.sin(beat * 0.8) * 20).toFixed(2)} 150 270)`);
      a.twirl?.setAttribute("transform", `translate(150 120) scale(${(0.86 + 0.14 * Math.cos(beat + i)).toFixed(3)} 1) rotate(${(Math.sin(beat * 0.5 + i) * 7).toFixed(2)}) translate(-150 -120)`);
      a.tassels.forEach((q, j) => q.setAttribute("transform", `rotate(${(Math.sin(beat * 1.4 + j) * 20).toFixed(1)})`));
      const hit = Math.abs(Math.sin(beat * 2));
      a.shake?.setAttribute("transform", `translate(260 220) scale(${(1 + hit * 0.03).toFixed(3)} ${(1 - hit * 0.03).toFixed(3)}) translate(-260 -220)`);
      a.sticks.forEach(({ s, k }) => s.setAttribute("transform", `translate(${k ? 30 : 470} ${k ? 60 : 40}) rotate(${(Math.sin(beat * 2 + k * Math.PI * 2) * 24 * (k ? -1 : 1)).toFixed(1)} 0 160)`));
      a.toot?.setAttribute("transform", `translate(40 250) rotate(${(Math.sin(beat) * 5 - 6).toFixed(2)}) scale(${(1 + hit * 0.04).toFixed(3)}) translate(-40 -250)`);
      if (a.note) {
        const n = (t * 0.9 * amp + i) % 1;
        a.note.setAttribute("transform", `translate(${(n * 60).toFixed(1)} ${(-n * 70).toFixed(1)})`);
        fade(a.note, Math.sin(n * Math.PI));
      }
    });
  };
};

export const scenes: Record<string, Setup> = {
  "b-weddings": weddings,
  "b-engagements": engagements,
  "b-birthdays": birthdays,
  "b-parties": parties,
  "b-housewarmings": housewarmings,
  "b-anniversaries": anniversaries,
  "b-hero": hero,
  "b-template": template,
  "b-parade": parade,
};
