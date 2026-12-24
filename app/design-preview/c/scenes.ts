import { all, Bits, fade, move, num, one, pick, rand, trace, type Bit, type Setup } from "../engine";
import { clamp, inOut, lerp, out, ring, seg } from "../geom";

/** World C lights up, shimmers and reveals. Nothing bounces; light travels. */

/** Uncovers the lit drawing from its lamp and warms the wall around it. */
function lamp(root: HTMLElement) {
  const c = one(root, "light");
  const lit = one(root, "lit");
  const glow = one(root, "glow");
  const [a, b] = [num(c, "r"), num(c, "to")];
  let open = false;
  return (v: number, flicker = 0) => {
    c.setAttribute("r", (lerp(a, b, v) * (1 + flicker * 0.02)).toFixed(1));
    // Fully lit rooms need no mask, which keeps the loop light
    if (open !== v >= 1) lit.style.mask = (open = v >= 1) ? "none" : "";
    fade(glow, v * (0.9 + 0.1 * flicker));
  };
}

const speck = (g: CanvasRenderingContext2D, b: Bit) => {
  g.globalCompositeOperation = "lighter";
  g.fillStyle = b.c;
  const a = g.globalAlpha;
  g.globalAlpha = a * 0.22;
  g.beginPath();
  g.arc(0, 0, b.s * 3.2, 0, 7);
  g.fill();
  g.globalAlpha = a;
  g.beginPath();
  g.arc(0, 0, b.s, 0, 7);
  g.fill();
};
const petal = (g: CanvasRenderingContext2D, b: Bit) => {
  g.scale(1, Math.cos(b.life * 4 + b.k * 7) * 0.8 + 0.2);
  g.fillStyle = b.c;
  g.beginPath();
  g.ellipse(0, 0, b.s, b.s * 0.6, 0, 0, 7);
  g.fill();
};
const streak = (g: CanvasRenderingContext2D, b: Bit) => {
  g.globalCompositeOperation = "lighter";
  g.strokeStyle = b.c;
  g.lineWidth = b.s;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(-b.vx * 0.055, -b.vy * 0.055);
  g.stroke();
};
const fx = (root: HTMLElement) => root.querySelector<HTMLCanvasElement>('canvas[data-p="fx"]')!;
const shake = (t: number, i = 0) => Math.sin(t * 11 + i * 2.1) * 0.5 + Math.sin(t * 17 + i) * 0.5;

/** The chandeliers come down, the fire takes, and petals fall through the light. */
const weddings: Setup = (root) => {
  const light = lamp(root);
  const lamps = all(root, "lamp").map((el) => ({ el, halo: one(el, "halo"), wick: one(el, "wick"), len: num(el, "len") }));
  const swags = all(root, "swag").map((el) => ({ kids: [...el.children], s: el.dataset.s!.split(" ").map(Number) }));
  const [fire, heat] = [one(root, "fire"), one(root, "fireglow")];
  const petals = new Bits(fx(root), petal, { gravity: 46, drag: 0.7, sway: 60 });
  return ({ p, amp, t, dt, live }) => {
    light(out(p), shake(t) * amp);
    lamps.forEach(({ el, halo, wick, len }, i) => {
      const k = out(seg(p, i * 0.09, 0.7 + i * 0.1));
      move(el, 0, lerp(-10, len, k), Math.sin(t * 1.3 + i * 1.7) * 2.4 * amp + Math.sin(k * 9) * 3 * (1 - k));
      fade(halo, seg(p, 0.25 + i * 0.12, 0.6 + i * 0.12) * (0.9 + 0.1 * shake(t, i) * amp));
      fade(wick, lerp(0.25, 1, seg(p, 0.2 + i * 0.12, 0.5 + i * 0.12)));
    });
    swags.forEach(({ kids, s: [x1, y1, x2, y2, d] }, i) => {
      const drop = lerp(0.3, 1, ring(seg(p, i * 0.05, 0.95))) * d;
      const sx = Math.sin(t * 1.5 + i) * 7 * amp;
      const path = `M${x1} ${y1}Q${((x1 + x2) / 2 + sx).toFixed(1)} ${((y1 + y2) / 2 + drop * 2).toFixed(1)} ${x2} ${y2}`;
      kids.forEach((k) => k.setAttribute("d", path));
    });
    const f = lerp(0.42, 1.12, out(seg(p, 0.05, 0.6)));
    move(fire, 0, 0, shake(t, 3) * 3 * amp, f * (1 + 0.05 * shake(t, 5) * amp), f * (1 + 0.12 * shake(t) * amp));
    fade(heat, lerp(0.3, 0.95, p));
    if (live && p > 0.3) {
      const [w, h] = petals.size();
      petals.every(dt, 15, () => ({ x: rand(0.2, 0.8) * w, y: rand(0.2, 0.36) * h, vx: rand(-20, 20), s: rand(4, 8), max: rand(2.2, 3.4), c: pick(["#ffb84a", "#ffd58c", "#ff7f7a", "#e2556b"]) }));
    }
    return petals.step(dt, t);
  };
};

/** The rings cross the moon and flare; the peacock's train sweeps open, eye by eye. */
const engagements: Setup = (root) => {
  const light = lamp(root);
  const feathers = all(root, "feather").map((el) => ({ el, u: num(el, "u"), eye: one(el, "eye"), shine: one(el, "shine") }));
  const [a, b, over, flare, bird] = ["ring-a", "ring-b", "ring-over", "flare", "bird"].map((n) => one(root, n));
  const motes = new Bits(fx(root), speck, { drag: 0.4, sway: 26 });
  return ({ p, amp, t, dt, live }) => {
    light(out(p));
    feathers.forEach(({ el, u, eye, shine }, i) => {
      const k = out(seg(p, Math.abs(u) * 0.1, 0.8 + Math.abs(u) * 0.2));
      el.setAttribute("transform", `rotate(${(lerp(u * 9 - 8, u * 62 - 6, k) + Math.sin(t * 1.5 + u * 2.6) * 1.8 * amp).toFixed(2)})`);
      const v = seg(p, 0.3 + i * 0.05, 0.5 + i * 0.05);
      eye.style.fill = v > 0.5 ? "#ffd27a" : "";
      fade(shine, v * lerp(1, 0.55 + 0.45 * Math.sin(t * 3 - i * 0.7), amp));
    });
    const k = inOut(seg(p, 0, 0.72));
    const [xa, xb] = [lerp(196, 262, k), lerp(398, 322, k)];
    move(a, xa, lerp(306, 372, k) + Math.sin(t * 1.4) * 2 * amp, lerp(-60, 0, k));
    move(over, xa, lerp(306, 372, k) + Math.sin(t * 1.4) * 2 * amp);
    fade(over, p > 0.66 ? 1 : 0);
    move(b, xb, lerp(306, 372, k) + Math.sin(t * 1.4) * 2 * amp, lerp(50, 0, k));
    const s = Math.sin(seg(p, 0.58, 1) * Math.PI) * 1.25 + (p >= 1 ? 0 : 0) + amp * seg(p, 0.9, 1) * (0.34 + 0.18 * Math.sin(t * 5));
    move(flare, xb, lerp(306, 372, k) - 64, t * 14, Math.max(0.001, s));
    move(bird, 0, 0, Math.sin(t * 1.1) * 0.7 * amp);
    if (live && p > 0.4) {
      const [w, h] = motes.size();
      motes.every(dt, 9, () => ({ x: rand(0.2, 0.8) * w, y: rand(0.4, 0.9) * h, vy: rand(-46, -14), vx: rand(-10, 10), s: rand(1, 2.4), max: rand(1.6, 2.8), c: pick(["#9ff0e2", "#ffe6ad", "#d5f3e6"]) }));
    }
    return motes.step(dt, t);
  };
};

/** Each candle widens the light by one step, then the cake throws gold sparks. */
const birthdays: Setup = (root) => {
  const light = lamp(root);
  const flames = all(root, "flame");
  const ribbons = all(root, "ribbon");
  const sparks = new Bits(fx(root), streak, { gravity: 520, drag: 0.8 });
  let before = 0;
  return ({ p, amp, t, dt, live }) => {
    let v = 0;
    flames.forEach((f, i) => {
      const k = out(seg(p, i * 0.13, 0.2 + i * 0.13));
      v += k / 5;
      const s = Math.max(0.001, k * (1 + 0.1 * shake(t, i) * amp));
      move(f, 0, 0, shake(t, i + 4) * 5 * amp, k ? lerp(0.5, 1, k) : 0.001, s);
      fade(f, k);
    });
    light(v, shake(t) * amp);
    ribbons.forEach((r, i) => {
      trace(r, inOut(seg(p, 0.3 + i * 0.06, 1)));
      r.setAttribute("transform", `translate(0 ${(Math.sin(t * 1.8 + i * 2) * 5 * amp).toFixed(1)})`);
    });
    const [w, h] = live ? sparks.size() : [0, 0];
    const shoot = () => {
      const a = rand(-Math.PI * 0.86, -Math.PI * 0.14);
      const s = rand(0.5, 1.25) * h * 0.72;
      return { x: w * 0.5 + rand(-18, 18), y: h * 0.36, vx: Math.cos(a) * s * 0.75, vy: Math.sin(a) * s, a: 0, va: 0, s: rand(1.4, 3), max: rand(0.7, 1.3), c: pick(["#ffd27a", "#fff0cf", "#ffb84a", "#ff8f9a"]) };
    };
    if (live && dt && before < 0.66 && p >= 0.66) for (let i = 0; i < 60; i++) sparks.add(shoot());
    before = p;
    if (live && p > 0.7 && amp > 0.3) sparks.every(dt, 36, shoot);
    return sparks.step(dt, t);
  };
};

/** Bulbs run along the wires, fireworks open, and coloured light follows the pointer. */
const parties: Setup = (root) => {
  const light = lamp(root);
  const bulbs = all(root, "bulb").map((el) => ({ el, u: num(el, "x") / 1300 }));
  const beams = all(root, "beam");
  const dancers = all(root, "dancer");
  const rims = all(root, "rim");
  const cursor = one(root, "cursor");
  const sky = new Bits(fx(root), streak, { gravity: 95, drag: 1.7 });
  const hues = ["#ff5fa2", "#ffc35c", "#4fd0c8", "#c48bff", "#fff0cf"];
  let next = 0.5;
  return ({ p, amp, t, dt, x, y, live }) => {
    light(out(p));
    bulbs.forEach(({ el, u }, i) => {
      const v = seg(p, clamp(u) * 0.66, clamp(u) * 0.66 + 0.16);
      fade(el, v * lerp(1, 0.72 + 0.28 * Math.sin(t * 4 + i * 1.3), amp));
    });
    beams.forEach((b, i) => {
      const bx = [420, 700, 900][i];
      const aim = Math.atan2(x * 1300 - bx, Math.max(140, 640 - y * 720)) * (180 / Math.PI);
      b.setAttribute("transform", `rotate(${lerp([-30, 6, 34][i], clamp(aim, -64, 64) * 0.8 + [-9, 0, 9][i], out(p)).toFixed(2)})`);
      fade(b, 0.5 * out(seg(p, 0.2 + i * 0.12, 0.7 + i * 0.12)));
    });
    dancers.forEach((d, i) => {
      const hop = Math.abs(Math.sin(t * 5 + i * 1.1));
      move(d, Math.sin(t * 2.5 + i) * 5 * amp, lerp(26, 0, out(seg(p, i * 0.03, 0.6 + i * 0.03))) - hop * 15 * amp, Math.sin(t * 5 + i * 1.1) * 4 * amp);
    });
    rims.forEach((r) => fade(r, seg(p, 0.35, 0.9)));
    cursor.style.transform = `translate(${(x * root.offsetWidth).toFixed(1)}px, ${(y * root.offsetHeight).toFixed(1)}px)`;
    cursor.style.setProperty("background-color", hues[Math.floor(clamp(x, 0, 0.999) * 4)]);
    fade(cursor, 0.75 * p);
    // Fireworks
    next -= live ? dt : 0;
    if (!live) next = 0.42;
    else if (next <= 0) {
      const [w, h] = sky.size();
      const [cx, cy] = [rand(0.24, 0.86) * w, rand(0.1, 0.34) * h];
      const c = pick(hues);
      const n = 34;
      const power = rand(0.5, 0.85) * h * 0.72;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283;
        const v = power * (i % 2 ? 1 : 0.62) * rand(0.94, 1.06);
        sky.add({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: 0, va: 0, s: rand(1.6, 2.8), max: rand(1, 1.5), c: i % 2 ? c : "#fff0cf" });
      }
      next = rand(0.55, 1);
    }
    return sky.step(dt, t);
  };
};

/** The doors part and the light walks down the steps, waking each diya as it passes. */
const housewarmings: Setup = (root) => {
  const light = lamp(root);
  const doors = all(root, "door").map((el) => ({ el, side: num(el, "side") }));
  const flames = all(root, "flame");
  const leaves = all(root, "leaf").map((el) => ({ el, at: el.getAttribute("transform")! }));
  const spill = one(root, "spill");
  const motes = new Bits(fx(root), speck, { drag: 0.3, sway: 20 });
  return ({ p, amp, t, dt, live }) => {
    const open = inOut(seg(p, 0, 0.74));
    light(out(seg(p, 0.08, 1)), shake(t) * amp * 0.4);
    doors.forEach(({ el, side }) => el.setAttribute("transform", `translate(${side < 0 ? 150 : 550} 760) skewY(${(side * -9 * open).toFixed(2)}) scale(${lerp(1, 0.2, open).toFixed(3)} 1) translate(0 -760)`));
    const s = out(seg(p, 0.12, 0.9));
    spill.setAttribute("transform", `translate(350 762) scale(${lerp(0.12, 1, s).toFixed(3)} ${lerp(0.2, 1, s).toFixed(3)}) translate(-350 -762)`);
    fade(spill, s * (0.94 + 0.06 * shake(t) * amp));
    flames.forEach((f, i) => {
      const row = Math.floor(i / 2);
      const k = out(seg(p, 0.24 + row * 0.15, 0.48 + row * 0.15));
      const z = lerp(0.36, 1, k);
      move(f, 0, 0, shake(t, i) * 5 * amp, z, z * (1 + 0.13 * shake(t, i + 2) * amp));
      fade(f, lerp(0.4, 1, k));
    });
    leaves.forEach(({ el, at }, i) => el.setAttribute("transform", `${at} rotate(${(Math.sin(t * 2.2 + i) * 9 * amp + Math.sin(p * Math.PI) * 16 * (i % 2 ? 1 : -1)).toFixed(1)})`));
    if (live && p > 0.4) {
      const [w, h] = motes.size();
      motes.every(dt, 14, () => ({ x: rand(0.3, 0.7) * w, y: rand(0.4, 0.8) * h, vy: rand(-24, 34), vx: rand(-26, 26), s: rand(0.9, 2.2), max: rand(1.8, 3), c: pick(["#ffe6ad", "#ffd27a"]) }));
    }
    return motes.step(dt, t);
  };
};

/** Light climbs both vines, meets at the top, and every rose opens as it passes. */
const anniversaries: Setup = (root) => {
  const light = lamp(root);
  const vines = all(root, "vine");
  const sparks = all(root, "spark");
  const leaves = all(root, "leafy").map((el) => ({ el, at: num(el, "at") }));
  const blooms = all(root, "bloom").map((el) => ({ el, at: num(el, "at") }));
  const auras = all(root, "aura").map((el) => ({ el, at: num(el, "at") }));
  const swing = one(root, "swing");
  const flies = new Bits(fx(root), speck, { drag: 0.5, sway: 90 });
  return ({ p, amp, t, dt, live }) => {
    const grow = lerp(0.34, 1, inOut(p));
    light(out(p));
    vines.forEach((v) => trace(v, grow));
    sparks.forEach((s, i) => {
      const u = p < 1 ? grow : (t * 0.34 + i * 0.5) % 1;
      s.style.strokeDashoffset = (0.06 - u).toFixed(3);
      fade(s, p < 1 ? Math.sin(p * Math.PI) : amp * Math.sin(u * Math.PI));
    });
    leaves.forEach(({ el, at }, i) => el.setAttribute("transform", `rotate(${(Math.sin(t * 1.7 + i) * 6 * amp).toFixed(1)}) scale(${Math.max(0.001, out(seg(grow, at, at + 0.16))).toFixed(3)})`));
    blooms.forEach(({ el, at }, i) => {
      const k = out(seg(grow, at - 0.02, at + 0.14));
      move(el, 0, 0, lerp(-110, 0, k) + Math.sin(t * 1.2 + i) * 4 * amp, Math.max(0.001, k));
    });
    auras.forEach(({ el, at }, i) => fade(el, seg(p, at * 0.8, at * 0.8 + 0.2) * (0.5 + 0.2 * Math.sin(t * 2.4 + i * 1.4) * amp)));
    swing.setAttribute("transform", `rotate(${(Math.sin(t * 1.5) * 5 * amp + Math.sin(p * Math.PI * 2) * 3 * (1 - p)).toFixed(2)} 500 150)`);
    if (live && p > 0.3) {
      const [w, h] = flies.size();
      flies.every(dt, 13, () => ({ x: rand(0.12, 0.88) * w, y: rand(0.3, 0.84) * h, vy: rand(-26, 6), vx: rand(-24, 24), s: rand(1.4, 3), max: rand(1.6, 3.2), c: pick(["#d6f58a", "#ffe6ad", "#b9e06a"]) }));
    }
    return flies.step(dt, t);
  };
};

/** The seal gives, light pours up, and the letter rises across the moon. */
const hero: Setup = (root) => {
  const [flap, pour, halo] = ["flap", "pour", "halo"].map((n) => one(root, n));
  const letter = one(root, "letter");
  const env = one(root, "float");
  const lanterns = all(root, "lantern").map((el) => ({ el, z: num(el, "z"), i: num(el, "i") }));
  const embers = new Bits(fx(root), speck, { gravity: -26, drag: 0.5, sway: 60 });
  return ({ p, amp, t, dt, x, y, live }) => {
    flap.setAttribute("transform", `translate(0 420) scale(1 ${lerp(-0.72, 1, inOut(seg(p, 0, 0.45))).toFixed(3)}) translate(0 -420)`);
    const up = out(seg(p, 0.22, 1));
    letter.style.transform = `translateY(${lerp(34, 0, up).toFixed(2)}%)`;
    fade(pour, out(seg(p, 0.2, 0.7)) * (0.8 + 0.2 * Math.sin(t * 2) * amp));
    pour.setAttribute("transform", `translate(300 440) scale(${lerp(0.3, 1, up).toFixed(3)} ${lerp(0.2, 1, up).toFixed(3)}) translate(-300 -440)`);
    fade(halo, lerp(0.4, 1, up));
    env.style.transform = `translateY(${(Math.sin(t * 1.1) * 1.1 * amp).toFixed(2)}%) rotate(${((x - 0.5) * 3 * amp).toFixed(2)}deg)`;
    lanterns.forEach(({ el, z, i }) => {
      const rise = out(seg(p, 0.1 + (i % 5) * 0.08, 1));
      el.style.transform = `translate(${((x - 0.5) * -40 * z * amp).toFixed(1)}px, ${((1 - rise) * 90 * z + (y - 0.5) * -24 * z * amp + Math.sin(t * 0.9 + i * 1.7) * 9 * z * amp).toFixed(1)}px)`;
      fade(el, rise);
    });
    if (live && p > 0.3) {
      const [w, h] = embers.size();
      embers.every(dt, 10, () => ({ x: rand(0.3, 0.7) * w, y: rand(0.55, 0.66) * h, vy: rand(-90, -30), vx: rand(-24, 24), s: rand(0.9, 2.3), max: rand(1.4, 2.6), c: pick(["#ffd27a", "#fff0cf", "#ffb84a"]) }));
    }
    return embers.step(dt, t);
  };
};

/** The screen warms up, a line of light runs round its frame, and the water answers. */
const template: Setup = (root) => {
  const [run, halo, water, rays] = ["run", "halo", "water", "rays"].map((n) => one(root, n));
  return ({ p, amp, t }) => {
    trace(run, inOut(p));
    fade(run, lerp(1, 0.75 + 0.25 * Math.sin(t * 2.6), amp));
    fade(halo, lerp(0.22, 1, out(p)) * (1 - 0.1 * amp * (0.5 + 0.5 * Math.sin(t * 1.7))));
    fade(rays, 0.3 * out(seg(p, 0.2, 1)));
    fade(water, lerp(0.35, 1, out(seg(p, 0.15, 1))));
    water.style.transform = `scale(${(1 + Math.sin(t * 1.4) * 0.025 * amp).toFixed(4)}, 1)`;
  };
};

export const scenes: Record<string, Setup> = {
  "c-weddings": weddings,
  "c-engagements": engagements,
  "c-birthdays": birthdays,
  "c-parties": parties,
  "c-housewarmings": housewarmings,
  "c-anniversaries": anniversaries,
  "c-hero": hero,
  "c-template": template,
};
