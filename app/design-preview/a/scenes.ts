import { all, Bits, fade, move, num, one, pick, rand, trace, type Bit, type Setup } from "../engine";
import { back, inOut, lerp, out, ring, seg, TAU } from "../geom";
import { garland, strand, token, wash } from "../kit";

/** World A blooms, draws and floats. Everything eases in like paint into wet paper. */

const petalInk = (g: CanvasRenderingContext2D, b: Bit) => {
  const s = b.s;
  g.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(b.life * 3 + b.k * 6)));
  g.beginPath();
  g.moveTo(0, s);
  g.bezierCurveTo(-s, s * 0.3, -s * 0.8, -s, 0, -s * 0.8);
  g.bezierCurveTo(s * 0.8, -s, s, s * 0.3, 0, s);
  const a = g.globalAlpha;
  g.fillStyle = b.c;
  g.globalAlpha = a * 0.5;
  g.fill();
  g.globalAlpha = a * 0.75;
  g.strokeStyle = "#242a36";
  g.lineWidth = 0.9;
  g.stroke();
};

const dab = (g: CanvasRenderingContext2D, b: Bit) => {
  const a = g.globalAlpha;
  g.fillStyle = b.c;
  g.beginPath();
  g.ellipse(0, 0, b.s, b.s * 0.86, 0, 0, TAU);
  g.globalAlpha = a * 0.42;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = b.c;
  g.globalAlpha = a * 0.7;
  g.stroke();
};

const fx = (root: HTMLElement) => root.querySelector<HTMLCanvasElement>('canvas[data-p="fx"]')!;

const flicker = (t: number, i: number) => Math.sin(t * 11 + i * 2.1) * 0.06 + Math.sin(t * 17 + i * 4.7) * 0.04;

const weddings: Setup = (root) => {
  const ropes = all(root, "garland").map(garland);
  const hang = all(root, "strand").map((s) => strand(s));
  const blooms = all(root, "bloom");
  const patches = all(root, "wash").map(wash);
  const fire = one(root, "fire");
  const bits = new Bits(fx(root), petalInk, { gravity: 46, drag: 0.9, sway: 130 });
  const colours = ["rosewood", "marigold", "terracotta"].map(token);
  return ({ p, amp, t, dt, live }) => {
    ropes.forEach((r, i) => r(ring(seg(p, i * 0.05, 0.9 + i * 0.05)), amp * 17, t, i));
    hang.forEach((h, i) => h(ring(seg(p, 0.04 * i, 0.86 + 0.04 * i)), amp * 20, t, i * 1.4));
    blooms.forEach((b, i) => move(b, 0, 0, lerp(-24, 0, out(seg(p, i * 0.05, 0.7 + i * 0.05))) + Math.sin(t + i) * 2.5 * amp, lerp(0.78, 1.08, back(seg(p, i * 0.05, 0.65 + i * 0.05)))));
    patches.forEach((w, i) => w(out(seg(p, i * 0.1, 0.8)), 1.9, 0.12));
    fire.setAttribute("transform", `translate(518 664) scale(${(lerp(0.7, 1.15, out(p)) + flicker(t, 1) * amp).toFixed(3)} ${(lerp(0.6, 1.3, out(p)) + flicker(t, 3) * 2 * amp).toFixed(3)}) translate(-518 -664)`);
    if (live && amp > 0.1) {
      const [w, h] = bits.size();
      bits.every(dt, 26, () => ({ x: rand(0.1, 0.92) * w, y: rand(0.08, 0.24) * h, vy: rand(20, 60), vx: rand(-20, 20), s: rand(6, 15), max: rand(1.8, 3.2), c: pick(colours) }));
    }
    return bits.step(dt, t);
  };
};

const engagements: Setup = (root) => {
  const feathers = all(root, "feather").map((el) => ({ el, to: num(el, "to") }));
  const [a, b, over, glint] = ["ring-a", "ring-b", "ring-over", "glint"].map((n) => one(root, n));
  const patches = all(root, "wash").map(wash);
  const bloom = one(root, "bloom");
  const bits = new Bits(fx(root), dab, { gravity: -26, drag: 1.2, sway: 60 });
  const colours = ["peacock", "marigold"].map(token);
  return ({ p, amp, t, dt, live }) => {
    feathers.forEach(({ el, to }, i) => {
      const k = back(seg(p, i * 0.05, 0.72 + i * 0.045), 1.2);
      const s = [0.86, 0.97, 1.06, 1, 0.94, 0.82][i];
      el.setAttribute("transform", `rotate(${(lerp(to * 0.15, to, k) + Math.sin(t * 1.5 + i * 0.7) * 1.8 * amp).toFixed(2)}) scale(${(s * lerp(0.9, 1.06, k)).toFixed(3)})`);
    });
    const slide = back(seg(p, 0.06, 0.72), 1.5);
    const xa = lerp(208, 265, slide);
    const xb = lerp(432, 375, slide);
    move(a, xa, 0, lerp(-26, 0, slide));
    move(b, xb, 0, lerp(26, 0, slide));
    move(over, xa, 0);
    fade(over, seg(p, 0.42, 0.6));
    // The glint runs once round both rings, then keeps circling
    const w = p < 1 ? seg(p, 0.45, 1) * TAU * 0.9 : TAU * 0.9 + t * 1.5;
    const first = Math.floor(w / TAU) % 2 === 0;
    move(glint, (first ? xb : xa) + Math.cos(w - 2.4) * 84, Math.sin(w - 2.4) * 84, w * 40, (0.8 + 0.4 * Math.sin(t * 9)) * seg(p, 0.45, 0.6));
    fade(glint, seg(p, 0.45, 0.55));
    patches.forEach((k) => k(out(p), 1.7, 0.14));
    move(bloom, 0, 0, 40 * out(p), lerp(0.8, 1.15, back(p)));
    if (live && amp > 0.1) {
      const [cw, ch] = bits.size();
      bits.every(dt, 9, () => ({ x: rand(0.15, 0.85) * cw, y: rand(0.3, 0.8) * ch, vy: rand(-40, -14), s: rand(2, 7), max: rand(1.2, 2.2), c: pick(colours) }));
    }
    return bits.step(dt, t);
  };
};

const birthdays: Setup = (root) => {
  const flames = all(root, "flame");
  const ribbons = all(root, "ribbon");
  const patches = all(root, "wash").map(wash);
  const bits = new Bits(fx(root), dab, { gravity: -40, drag: 0.8, sway: 90 });
  const colours = ["rosewood", "marigold", "peacock", "plum"].map(token);
  return ({ p, amp, t, dt, live }) => {
    flames.forEach((f, i) => {
      const k = seg(p, 0.05 + i * 0.13, 0.3 + i * 0.13);
      const s = back(k, 2.6);
      move(f, 0, 0, Math.sin(t * 5 + i) * 4 * amp, Math.max(0.001, s), Math.max(0.001, s * (1 + flicker(t, i) * 2.4 * amp)));
      fade(f, k);
    });
    ribbons.forEach((r, i) => trace(r, inOut(seg(p, 0.08 + i * 0.08, 1))));
    patches.forEach((k) => k(out(p), 1.5, 0.2));
    if (live && amp > 0.1) {
      const [w, h] = bits.size();
      bits.every(dt, 20, () => ({ x: rand(0.18, 0.82) * w, y: rand(0.3, 0.6) * h, vy: rand(-80, -20), vx: rand(-40, 40), s: rand(2.5, 9), max: rand(1.1, 2.2), c: pick(colours) }));
    }
    return bits.step(dt, t);
  };
};

const parties: Setup = (root) => {
  const lamps = all(root, "lamp").map((el) => ({ el, fill: one(el, "fill"), halo: one(el, "halo") }));
  const dusk = one(root, "dusk");
  const spot = one(root, "spot");
  const hues = ["rosewood", "marigold", "peacock", "plum", "terracotta"];
  let last = "";
  return ({ p, amp, t, x, y }) => {
    lamps.forEach(({ el, fill, halo }, i) => {
      const k = out(seg(p, i * 0.065, i * 0.065 + 0.3));
      fade(fill, lerp(0.1, 0.74 + Math.sin(t * 2.6 + i * 1.7) * 0.1 * amp, k));
      fade(halo, k * (0.85 + Math.sin(t * 2.6 + i * 1.7) * 0.15 * amp));
      move(el, 0, 0, Math.sin(t * 1.5 + i * 0.9) * 3.4 * amp + Math.sin(p * Math.PI) * (i % 2 ? 5 : -5));
    });
    dusk.style.opacity = lerp(0.12, 0.52, out(p)).toFixed(3);
    const hue = hues[Math.min(4, Math.max(0, Math.floor(x * 5)))];
    if (hue !== last) spot.style.backgroundColor = `var(--color-${(last = hue)})`;
    spot.style.opacity = (0.62 * amp).toFixed(3);
    spot.style.left = "0";
    spot.style.transform = `translate(${((x * root.offsetWidth) - spot.offsetWidth / 2).toFixed(1)}px, ${((y * root.offsetHeight) - spot.offsetHeight / 2).toFixed(1)}px) rotate(${(t * 12).toFixed(1)}deg)`;
  };
};

const housewarmings: Setup = (root) => {
  const doors = all(root, "door").map((el) => ({ el, side: num(el, "side") }));
  const [inside, beam, spill] = ["inside", "beam", "spill"].map((n) => one(root, n));
  const flames = all(root, "flame");
  const toran = all(root, "toran");
  const patches = all(root, "wash").map(wash);
  const bits = new Bits(fx(root), dab, { gravity: -18, drag: 0.6, sway: 50 });
  const gold = token("marigold");
  return ({ p, amp, t, dt, live }) => {
    const open = back(seg(p, 0, 0.85), 0.9);
    doors.forEach(({ el, side }) => el.setAttribute("transform", `translate(${side < 0 ? 132 : 368} 0) skewY(${(side * -13 * open).toFixed(2)}) scale(${lerp(1, 0.3, open).toFixed(3)} 1)`));
    const light = out(seg(p, 0.12, 0.95));
    fade(inside, lerp(0.25, 1, light));
    fade(beam, 0.45 * light + 0.05 * amp * Math.sin(t * 3));
    spill.style.opacity = (0.6 * light).toFixed(3);
    spill.style.transform = `scale(${lerp(0.45, 1, light).toFixed(3)})`;
    flames.forEach((f, i) => {
      const k = back(seg(p, 0.1 + i * 0.1, 0.55 + i * 0.1), 2.4);
      const s = lerp(0.5, 1.15, k);
      move(f, 0, 0, Math.sin(t * 6 + i * 2) * 5 * amp, s, s * (1 + flicker(t, i) * 2.6 * amp));
    });
    toran.forEach((l, i) => move(l, 0, 0, Math.sin(t * 2.4 + i * 0.8) * 7 * amp + Math.sin(p * Math.PI) * (i % 2 ? 9 : -4)));
    patches.forEach((k) => k(out(p), 1.4, 0.08));
    if (live && amp > 0.15) {
      const [w, h] = bits.size();
      bits.every(dt, 12, () => ({ x: rand(0.3, 0.7) * w, y: rand(0.5, 0.85) * h, vy: rand(-50, -20), vx: rand(-24, 24), s: rand(1.5, 5), max: rand(1.2, 2.4), c: gold }));
    }
    return bits.step(dt, t);
  };
};

const opener = (el: Element) => {
  const petals = all(el, "petal").map((q) => ({ el: q, a: num(q, "a") }));
  petals.forEach((q) => (q.a = ((q.a + 540) % 360) - 180));
  return (k: number, t: number, amp: number) => petals.forEach(({ el: q, a }, i) => q.setAttribute("transform", `rotate(${(lerp(a * 0.2, a, k) + Math.sin(t + i) * 1.6 * amp).toFixed(2)}) scale(${lerp(0.5, 1, k).toFixed(3)} ${lerp(0.72, 1, k).toFixed(3)})`));
};

const anniversaries: Setup = (root) => {
  const stems = all(root, "stem");
  const sprigs = all(root, "sprig").map((el) => ({ el, at: num(el, "at") }));
  const heads = all(root, "head").map((el) => ({ open: opener(el), heart: one(el, "heart") }));
  const patches = all(root, "wash").map(wash);
  const bits = new Bits(fx(root), petalInk, { gravity: 20, drag: 1, sway: 120 });
  const colours = ["rosewood", "terracotta", "plum"].map(token);
  return ({ p, amp, t, dt, live }) => {
    const grow = inOut(seg(p, 0, 0.82));
    stems.forEach((s) => trace(s, grow));
    sprigs.forEach(({ el, at }, i) => {
      const k = back(seg(grow, at * 0.95, at * 0.95 + 0.2), 2.2);
      move(el, 0, 0, Math.sin(t * 1.6 + i) * 3 * amp, lerp(0.5, 1, k));
      fade(el, lerp(0.3, 1, Math.min(1, k)));
    });
    heads.forEach(({ open, heart }, i) => {
      const k = back(seg(p, 0.42 + i * 0.1, 0.9 + i * 0.1), 1.3);
      open(k, t * 1.4, amp);
      move(heart, 0, 0, 0, Math.max(0.01, k));
    });
    patches.forEach((k) => k(out(seg(p, 0.2, 1)), 2, 0.18));
    if (live && amp > 0.3) {
      const [w, h] = bits.size();
      bits.every(dt, 9, () => ({ x: rand(0.3, 0.75) * w, y: rand(0.1, 0.35) * h, vy: rand(6, 30), vx: rand(-30, 30), s: rand(5, 11), max: rand(1.8, 3), c: pick(colours) }));
    }
    return bits.step(dt, t);
  };
};

/** The envelope lets go of its flowers once, then stirs whenever it is touched. */
const hero: Setup = (root) => {
  const flap = one(root, "flap");
  const letter = root.querySelector<HTMLElement>('[data-p="letter"]')!;
  const blooms = all(root, "bloom").map((el) => ({ el, at: num(el, "at") }));
  const stems = all(root, "stem");
  const heads = all(root, "head").map(opener);
  const patches = all(root, "wash").map(wash);
  return ({ p, amp, t, x }) => {
    const open = out(seg(p, 0, 0.4));
    flap.setAttribute("transform", `translate(0 300) scale(1 ${lerp(-0.55, 1, open).toFixed(3)}) translate(0 -300)`);
    letter.style.transform = `translateY(${(lerp(9, 0, out(seg(p, 0.05, 0.6))) - 1.6 * amp).toFixed(2)}%) rotate(${((x - 0.5) * 2.4 * amp).toFixed(2)}deg)`;
    stems.forEach((s, i) => trace(s, inOut(seg(p, 0.12 + i * 0.05, 0.7 + i * 0.05))));
    blooms.forEach(({ el, at }, i) => {
      const k = back(seg(p, at, at + 0.36), 1.6);
      move(el, 0, 0, lerp(-50, 0, k) + Math.sin(t * 1.5 + i * 1.3) * 5 * amp, Math.max(0.01, k));
    });
    heads.forEach((h, i) => h(back(seg(p, 0.3 + i * 0.14, 0.86 + i * 0.14), 1.1), t, amp));
    patches.forEach((k, i) => k(out(seg(p, i * 0.08, 0.7 + i * 0.08)), 1.35, 0.3));
  };
};

const template: Setup = (root) => {
  const blooms = all(root, "bloom");
  const lines = all(root, "line");
  const patches = all(root, "wash").map(wash);
  const bits = new Bits(fx(root), petalInk, { gravity: -22, drag: 0.8, sway: 110 });
  const colour = token(root.dataset.hue ?? "rosewood");
  return ({ p, amp, t, dt, live }) => {
    blooms.forEach((b, i) => move(b, 0, 0, lerp(-30, 0, out(p)) + Math.sin(t * 1.4 + i) * 4 * amp, lerp(0.7, 1.12, back(seg(p, i * 0.08, 0.7 + i * 0.08)))));
    lines.forEach((l, i) => trace(l, inOut(seg(p, i * 0.12, 0.8 + i * 0.1))));
    patches.forEach((k) => k(out(p), 1.45, 0.2));
    root.style.setProperty("--float", `${(-6 * out(p) + Math.sin(t * 1.5) * 3 * amp).toFixed(2)}px`);
    if (live && amp > 0.2) {
      const [w, h] = bits.size();
      bits.every(dt, 7, () => ({ x: rand(0.05, 0.95) * w, y: h * rand(0.88, 0.98), vy: rand(-70, -30), s: rand(5, 11), max: rand(1.4, 2.4), c: colour }));
    }
    return bits.step(dt, t);
  };
};

export const scenes: Record<string, Setup> = {
  "a-weddings": weddings,
  "a-engagements": engagements,
  "a-birthdays": birthdays,
  "a-parties": parties,
  "a-housewarmings": housewarmings,
  "a-anniversaries": anniversaries,
  "a-hero": hero,
  "a-template": template,
};
