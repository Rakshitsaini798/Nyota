import { all, Bits, fade, move, num, one, pick, rand, trace, type Frame, type Setup } from "../engine";
import { back, clamp, inOut, lerp, out, seg, TAU } from "../geom";
import { film } from "./stage";

/** The player under every frame: its line fills while the scene plays. */
function player(root: HTMLElement) {
  const run = one(root, "run");
  const knob = one(root, "knob");
  const bars = all(root, "bar");
  let played = 0;
  return ({ p, amp, dt, t }: Frame) => {
    played = p ? played + dt * amp : 0;
    const at = lerp(0.05, 0.4 + 0.6 * (1 - Math.exp(-played * 0.14)), p);
    root.toggleAttribute("data-playing", amp > 0.3);
    if (run) {
      run.style.transform = `scaleX(${at.toFixed(4)})`;
      knob.style.transform = `translateX(${(at * 100).toFixed(2)}%)`;
    }
    bars.forEach((b, i) => {
      const u = i / bars.length;
      const own = 0.24 + 0.2 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.61));
      const beat = Math.abs(Math.sin(t * 5.2 + i * 0.83)) * 0.5 + Math.abs(Math.sin(t * 8.1 - i * 0.37)) * 0.34;
      const h = 60 * clamp(own + beat * amp * (0.5 + 0.5 * Math.sin(u * Math.PI)));
      b.setAttribute("y", ((60 - h) / 2).toFixed(1));
      b.setAttribute("height", h.toFixed(1));
      b.style.opacity = u <= at ? "1" : "0.38";
    });
  };
}

const petal = (g: CanvasRenderingContext2D, b: { s: number; c: string; k: number; life: number }) => {
  g.scale(1, 0.55 + 0.45 * Math.sin(b.life * 5 + b.k * 9));
  g.fillStyle = b.c;
  g.beginPath();
  g.ellipse(0, 0, b.s, b.s * 0.62, 0, 0, TAU);
  g.fill();
};
const paper = (g: CanvasRenderingContext2D, b: { s: number; c: string; k: number; life: number }) => {
  g.scale(1, Math.cos(b.life * 7 + b.k * 9));
  g.fillStyle = b.c;
  if (b.k < 0.3) {
    g.beginPath();
    g.arc(0, 0, b.s * 0.6, 0, TAU);
    g.fill();
  } else g.fillRect(-b.s * 0.7, -b.s * 0.35, b.s * 1.4, b.s * 0.7);
};
const canvas = (root: HTMLElement) => one(root, "fx") as unknown as HTMLCanvasElement;

/** Weddings: the curtain of marigolds parts, the camera walks in, and the garland goes on. */
const weddings: Setup = (root) => {
  const play = player(root);
  const strings = all(root, "string").map((el) => ({ el, x: num(el, "x"), side: num(el, "side"), i: num(el, "i") }));
  const [far, mid, stage, groom, varmala] = ["far", "mid", "stage", "groom", "varmala"].map((n) => one(root, n));
  const fall = new Bits(canvas(root), petal, { gravity: 46, drag: 0.6, sway: 90 });
  const zoom = (el: typeof far, k: number, dx: number) => move(el, 624 * (1 - k) + dx, 440 * (1 - k), 0, k);
  let thrown = false;
  return (f) => {
    const { p, amp, t, dt, x } = f;
    play(f);
    const look = (x - 0.5) * amp;
    const push = inOut(seg(p, 0, 0.92));
    zoom(far, lerp(1, 1.07, push), look * -10);
    zoom(mid, lerp(1, 1.2, push), look * -26);
    zoom(stage, lerp(1, 1.46, push), look * -44);
    for (const { el, x: x0, side, i } of strings) {
      const a = (7 - i) * 0.03;
      const v = out(seg(p, a, a + 0.6));
      const to = side < 0 ? -20 + i * 15 : 1260 - i * 15;
      const sway = Math.sin(seg(p, a, a + 0.8) * Math.PI) * side * 15 + Math.sin(t * 1.7 + i * 0.7) * 1.5 * amp;
      move(el, lerp(x0, to, v) + look * -70, -14, sway);
    }
    const bow = Math.sin(seg(p, 0.42, 0.92) * Math.PI);
    groom.setAttribute("transform", `rotate(${(-9 * bow).toFixed(2)} 685 566)`);
    const over = inOut(seg(p, 0.4, 0.84));
    move(varmala, lerp(578, 684, over), lerp(398, 369, over) - Math.sin(over * Math.PI) * 96, -14 * bow + Math.sin(t * 2) * 1.6 * amp, lerp(0.8, 1.06, over));
    const tones = ["#d4516a", "#f6b63a", "#f4a9ad", "#e6754d"];
    if (dt && f.live && p > 0.8 && !thrown) {
      const [w, h] = fall.size();
      for (let i = 0; i < 26; i++) fall.add({ x: w * rand(0.3, 0.76), y: h * rand(0.02, 0.2), vx: rand(-30, 30), vy: rand(10, 60), s: rand(5, 9), max: rand(1.6, 2.8), c: pick(tones) });
      thrown = true;
    }
    if (p < 0.4) thrown = false;
    if (dt && f.live && p === 1) {
      const [w, h] = fall.size();
      fall.every(dt, 11 * amp, () => ({ x: w * rand(0.14, 0.9), y: h * 0.06, vx: rand(-14, 14), vy: rand(16, 40), s: rand(4, 8), max: rand(2, 3.4), c: pick(tones) }));
    }
    return fall.step(dt, t);
  };
};

/** Engagements: a lens of peacock feathers opens and two blurred rings come together, sharp. */
const engagements: Setup = (root) => {
  const play = player(root);
  const blades = all(root, "blade");
  const ghosts = all(root, "ghost");
  const bokeh = all(root, "bokeh").map((el) => ({ el, x: num(el, "x"), y: num(el, "y") }));
  const [a, b, over, glint] = ["ring-a", "ring-b", "ring-over", "glint"].map((n) => one(root, n));
  return (f) => {
    const { p, amp, t, x, y } = f;
    play(f);
    const open = out(seg(p, 0, 0.72));
    blades.forEach((el, i) => {
      const breathe = Math.sin(t * 1.4 + i * 0.6) * 1.6 * amp;
      move(el, 0, lerp(-34, 104, open), lerp(8, 18, open) + Math.sin(open * Math.PI) * 34 + breathe);
    });
    const lx = (x - 0.5) * amp;
    const ly = (y - 0.5) * amp;
    const meet = back(seg(p, 0.18, 0.82), 1.1);
    const drift = Math.sin(t * 1.2) * 3 * amp;
    const ax = lerp(-92, -37, meet) + lx * 8;
    const bx = lerp(92, 37, meet) + lx * 16;
    move(a, ax, lerp(26, 12, meet) + drift, lerp(-60, 0, meet));
    move(b, bx, lerp(-20, -8, meet) - drift, lerp(50, 9, meet) + drift);
    move(over, ax, lerp(26, 12, meet) + drift);
    fade(over, seg(p, 0.6, 0.68));
    // Out of focus at first: each ring has a soft double that slides into it
    const soft = 1 - seg(p, 0.2, 0.8);
    move(ghosts[0], ax - 20 * soft, 12 - 14 * soft + drift, 0, 1 + soft * 0.4);
    move(ghosts[1], bx + 20 * soft, -8 + 14 * soft - drift, 0, 1 + soft * 0.4);
    ghosts.forEach((g) => fade(g, 0.45 * soft));
    bokeh.forEach(({ el, x: x0, y: y0 }, i) => {
      el.setAttribute("cx", (x0 + Math.sin(t * 0.7 + i * 2) * 12 * amp - lx * (20 + i * 9)).toFixed(1));
      el.setAttribute("cy", (y0 + Math.cos(t * 0.6 + i) * 12 * amp - ly * (14 + i * 6)).toFixed(1));
    });
    const flash = Math.sin(seg(p, 0.74, 1) * Math.PI) * 1.3 + (p === 1 ? Math.pow(Math.max(0, Math.sin(t * 2.6)), 8) * 0.9 * amp : 0);
    move(glint, bx + 48, -112 - drift, p * 60 + t * 24 * amp, Math.max(0.001, flash));
  };
};

/** Birthdays: the countdown runs, the years roll by, the cake climbs, and balloons carry the screen up. */
const birthdays: Setup = (root) => {
  const play = player(root);
  const [take, sweep, top] = ["take", "sweep", "top"].map((n) => one(root, n));
  const tiers = all(root, "tier");
  const years = all(root, "year");
  const flames = all(root, "flame");
  const lifts = all(root, "lift").map((el) => ({ el, x: num(el, "x"), i: num(el, "i"), cord: one(el, "cord"), balloon: one(el, "balloon") }));
  const tones = ["#d4516a", "#17707a", "#f6b63a", "#cdaedd", "#e6754d", "#8ed0c8"];
  const fall = new Bits(canvas(root), paper, { gravity: 420, drag: 1.5, sway: 120 });
  let thrown = false;
  return (f) => {
    const { p, amp, t, dt } = f;
    play(f);
    // One turn of the countdown for each age
    const turn = (0.16 + p * 2.84) % 1 || (p ? 1 : 0);
    const a = Math.min(0.9999, turn) * TAU;
    sweep.setAttribute("d", `M320 300V38A262 262 0 ${turn > 0.5 ? 1 : 0} 1 ${(320 + 262 * Math.sin(a)).toFixed(1)} ${(300 - 262 * Math.cos(a)).toFixed(1)}Z`);
    fade(sweep, 0.86 * (1 - seg(p, 0.88, 1)));
    const two = back(seg(p, 0.22, 0.44), 2.4);
    const three = back(seg(p, 0.5, 0.72), 2.4);
    const wob = Math.sin(t * 5) * 0.012 * amp;
    const grow = (el: (typeof tiers)[0], foot: number, dy: number, k: number) => {
      const w = lerp(0.7, 1, clamp(k)) - (k > 1 ? (k - 1) * 0.6 : 0);
      el.setAttribute("transform", `translate(${(320 * (1 - w)).toFixed(2)} ${(foot * (1 - k) + dy).toFixed(2)}) scale(${w.toFixed(4)} ${Math.max(0.001, k).toFixed(4)})`);
      el.style.visibility = k <= 0.001 ? "hidden" : "";
    };
    grow(tiers[0], 556, 0, 1 + wob);
    grow(tiers[1], 452, -104 * wob, two + wob * (two > 0.5 ? 1 : 0));
    grow(tiers[2], 362, 90 * (1 - two) - 194 * wob, three);
    move(top, 0, 452 - 90 * two - 78 * three - 200 * wob);
    years.forEach((el, i) => {
      const come = i ? back(seg(p, 0.28 * i, 0.28 * i + 0.13), 2.6) : 1;
      const go = i < 2 ? out(seg(p, 0.28 * (i + 1) - 0.05, 0.28 * (i + 1) + 0.05)) : 0;
      el.setAttribute("transform", `translate(320 ${(-6 - 34 * go).toFixed(1)}) scale(${lerp(0.5, 1, come).toFixed(3)} ${Math.max(0.001, come * (1 - go)).toFixed(3)})`);
      el.style.visibility = come * (1 - go) < 0.02 ? "hidden" : "";
    });
    flames.forEach((el, i) => {
      const lit = back(seg(p, 0.74 + i * 0.06, 0.92 + i * 0.06), 2.2);
      const flick = 1 + Math.sin(t * 11 + i * 2) * 0.12 * amp;
      el.setAttribute("transform", `translate(0 ${(-66 * (1 - lit * flick)).toFixed(2)}) scale(${Math.max(0.001, lit * (2 - flick)).toFixed(3)} ${Math.max(0.001, lit * flick).toFixed(3)})`);
    });
    const up = back(seg(p, 0.12, 0.86), 1.3);
    const bob = Math.sin(t * 1.7) * amp;
    take.style.transform = `translateY(${(-5.2 * up - bob * 0.9).toFixed(2)}%) rotate(${(-2.2 * up + Math.sin(t * 1.1) * 0.7 * amp).toFixed(3)}deg)`;
    lifts.forEach(({ el, x, i, cord, balloon }) => {
      const v = back(seg(p, 0.04 + ((i * 3) % 5) * 0.05, 0.62 + ((i * 3) % 5) * 0.05), 1.2);
      const y = lerp(398 - (i % 2) * 34, 168 + Math.abs(i - 2) * 22 + (i % 2) * 20, v) + Math.sin(t * 1.9 + i * 1.7) * 7 * amp;
      const dx = Math.sin(t * 1.3 + i) * 8 * amp;
      move(el, x, 0);
      move(balloon, dx, y, (i - 2) * 4 * v + dx * 0.7);
      const pull = (320 - x) * 0.42;
      cord.setAttribute("d", `M${dx.toFixed(1)} ${(y + 6).toFixed(1)}Q${(dx * 0.3 + pull * 0.1).toFixed(1)} ${((y + 262) / 2 + 24).toFixed(1)} ${pull.toFixed(1)} 262`);
    });
    if (dt && f.live && p > 0.72 && !thrown) {
      const [w, h] = fall.size();
      for (let i = 0; i < 56; i++) {
        const s = i % 2 ? 1 : -1;
        fall.add({ x: w * (0.5 + s * 0.28), y: h * 0.8, vx: s * rand(-300, 60), vy: rand(-620, -300), s: rand(6, 11), max: rand(1.5, 2.5), c: pick(tones) });
      }
      thrown = true;
    }
    if (p < 0.4) thrown = false;
    if (dt && f.live && p === 1) {
      const [w, h] = fall.size();
      fall.every(dt, 9 * amp, () => ({ x: w * rand(0.2, 0.8), y: h * 0.22, vy: -40, vx: rand(-40, 40), s: rand(5, 9), max: 2, c: pick(tones) }));
    }
    return fall.step(dt, t);
  };
};

/** Parties: evening falls in one cut, the lights run along the wire, and everybody dances. */
const parties: Setup = (root) => {
  const play = player(root);
  const night = all(root, "night");
  const far = one(root, "far");
  const tiles = all(root, "tile");
  const beams = all(root, "beam");
  const bulbs = all(root, "bulb").map((el, i) => ({ el, x: num(el, "x"), glow: all(root, "shine")[i] }));
  const cast = all(root, "dancer").map((el) => ({ el, arms: all(el, "arm").map((arm) => ({ arm, side: num(arm, "side") })), skirt: el.querySelector<SVGElement>('[data-p="skirt"]') }));
  return (f) => {
    const { p, amp, t, x } = f;
    play(f);
    const dark = inOut(seg(p, 0.04, 0.46));
    night.forEach((el) => fade(el, dark));
    move(far, (0.5 - x) * 40 * amp, 0);
    const beat = t * 5.2;
    tiles.forEach((el, i) => {
      const on = 0.5 + 0.5 * Math.sin(beat + i * 2.1);
      fade(el, lerp(0.42, lerp(0.5, on > 0.5 ? 1 : 0.24, amp), dark));
    });
    beams.forEach((el, i) => {
      const home = 330 + i * 470;
      const to = lerp(home, x * 1600, 0.72 * amp);
      const lean = (-Math.atan2(to - home, 470) * 180) / Math.PI + Math.sin(t * 1.1 + i * 2) * 7 * amp;
      move(el, home, -20, lean + (1 - p) * (i - 1) * 30);
      fade(el, 0.3 * seg(p, 0.3 + i * 0.08, 0.7 + i * 0.08));
    });
    bulbs.forEach(({ el, x: bx, glow }, i) => {
      const u = (bx + 20) / 1650;
      const lit = seg(p, 0.12 + u * 0.6, 0.18 + u * 0.6);
      const wink = 1 - 0.45 * amp * (Math.sin(beat * 0.5 - i * 1.2) > 0.3 ? 1 : 0);
      fade(el, lit * wink);
      fade(glow, 0.34 * lit * wink);
    });
    cast.forEach(({ el, arms, skirt }, i) => {
      const v = back(seg(p, 0.1 + i * 0.05, 0.58 + i * 0.05), 1.6);
      const b = beat * 0.5 + i * 0.8;
      const hop = Math.abs(Math.sin(b)) * amp;
      el.setAttribute("transform", `translate(${(Math.sin(b) * 9 * amp).toFixed(1)} ${(-hop * 20 - Math.sin(seg(p, 0.05 + i * 0.05, 0.6 + i * 0.05) * Math.PI) * 26).toFixed(1)}) rotate(${(Math.sin(b) * 5 * amp).toFixed(2)} 80 320)`);
      for (const { arm, side } of arms) {
        const wave = Math.sin(b * 2 + (side > 0 ? 1.6 : 0)) * 17 * amp;
        arm.setAttribute("transform", `rotate(${(side * lerp(118 - (i % 3) * 14, 0, v) + wave).toFixed(2)} ${side < 0 ? 58 : 102} 112)`);
      }
      if (skirt) {
        const flare = 1 + 0.12 * Math.sin(b * 2) * amp;
        skirt.setAttribute("transform", `translate(${(80 * (1 - flare)).toFixed(2)} 0) scale(${flare.toFixed(3)} 1)`);
      }
    });
  };
};

/** Housewarmings: one whole day goes past, and the house lights up to welcome you. */
const housewarmings: Setup = (root) => {
  const play = player(root);
  const [noon, dusk, stars, orbit, shade, hall, rangoli] = ["noon", "dusk", "stars", "orbit", "shade", "hall", "rangoli"].map((n) => one(root, n));
  const lit = all(root, "lit");
  const doors = all(root, "door").map((el) => ({ el, side: num(el, "side") }));
  const flames = all(root, "flame");
  const aura = all(root, "aura");
  const order = [3, 1, 4, 0, 2];
  return (f) => {
    const { p, amp, t, x } = f;
    play(f);
    const day = inOut(seg(p, 0, 0.86));
    orbit.setAttribute("transform", `rotate(${(lerp(-17, 192, day) + (x - 0.5) * 5 * amp).toFixed(2)} 240 590)`);
    fade(noon, Math.sin(clamp(seg(p, 0.05, 0.65)) * Math.PI) * 0.95);
    fade(dusk, seg(p, 0.34, 0.68));
    fade(stars, seg(p, 0.6, 0.86) * (1 - 0.3 * amp * (0.5 + 0.5 * Math.sin(t * 3))));
    fade(shade, 0.42 * seg(p, 0.34, 0.7));
    lit.forEach((el, i) => fade(el, seg(p, 0.42 + order[i] * 0.07, 0.48 + order[i] * 0.07) * (1 - 0.06 * amp * Math.sin(t * 7 + i * 2))));
    const open = back(seg(p, 0.5, 0.92), 1.1);
    for (const { el, side } of doors) {
      const hinge = side < 0 ? 180 : 300;
      const k = lerp(1, 0.2, open);
      el.setAttribute("transform", `translate(${(hinge * (1 - k)).toFixed(2)} 0) scale(${k.toFixed(4)} 1)`);
    }
    move(hall, (x - 0.5) * 6 * amp, 16 * (1 - out(seg(p, 0.6, 1))) + Math.sin(t * 2) * 1.4 * amp);
    trace(rangoli, seg(p, 0.46, 1));
    flames.forEach((el, i) => {
      const v = back(seg(p, 0.66 + i * 0.08, 0.88 + i * 0.08), 2.2);
      const flick = 1 + Math.sin(t * 10 + i * 2.4) * 0.14 * amp;
      el.setAttribute("transform", `skewX(${((x - 0.5) * -26 * amp).toFixed(1)}) scale(${Math.max(0.001, v * (2 - flick)).toFixed(3)} ${Math.max(0.001, v * flick).toFixed(3)})`);
      fade(aura[i], 0.4 * clamp(v) * flick);
    });
  };
};

/** Anniversaries: the reel runs through three moments, and two young trees grow into one. */
const anniversaries: Setup = (root) => {
  const play = player(root);
  const reel = one(root, "reel-run");
  const holes = one(root, "holes");
  const unlit = all(root, "unlit");
  const trees = all(root, "tree").map((el) => ({ el, blooms: all(el, "bloom") }));
  const fall = new Bits(canvas(root), petal, { gravity: 26, drag: 0.5, sway: 80 });
  return (f) => {
    const { p, amp, t, dt, x } = f;
    play(f);
    move(reel, (0.5 - x) * 26 * amp, 0);
    // The holes run past like film through a gate, a whole number of steps so they rest where they began
    move(holes, -((inOut(p) * 300 + t * 34 * amp) % 60), 0);
    trees.forEach(({ el, blooms }, i) => {
      const v = back(seg(p, i * 0.24, 0.42 + i * 0.24), 1.3);
      fade(unlit[i], i ? 0.62 * (1 - seg(p, i * 0.24 - 0.06, i * 0.24 + 0.1)) : 0);
      const lean = Math.sin(t * 1.2 + i) * 1.1 * amp;
      move(el, 0, 0, lean, lerp([0.86, 0.72, 0.7][i], 1, v));
      blooms.forEach((b, k) => {
        const a = i * 0.22 + 0.12 + ((k * 7) % blooms.length) * (0.24 / blooms.length);
        const g = back(seg(p, a, a + 0.24), 2.2);
        move(b, 0, 0, 0, lerp(0.56, 1, g) * (1 + Math.sin(t * 2.2 + k) * 0.04 * amp));
      });
    });
    if (dt && f.live && p > 0.86) {
      const [w, h] = fall.size();
      fall.every(dt, 9 * amp, () => ({ x: w * rand(0.7, 0.98), y: h * rand(0.16, 0.34), vx: rand(-46, -6), vy: rand(8, 24), s: rand(4, 7), max: rand(2, 3.2), c: pick(["#d4516a", "#f4a9ad", "#fffaf4"]) }));
    }
    return fall.step(dt, t);
  };
};

/** Templates: the strip moves on a little and the frame steps forward. */
const template: Setup = (root) => {
  const play = player(root);
  const holes = one(root, "holes");
  const slot = one(root, "slot");
  const stills = all(root, "still");
  return (f) => {
    const { p, amp, t, x, y } = f;
    play(f);
    if (holes) holes.style.transform = `translateY(${(-((out(p) * 200 + t * 26 * amp) % 100) / 2).toFixed(2)}%)`;
    stills.forEach((el, i) => (el.style.transform = `translateY(${((i ? 1 : -1) * out(p) * 5).toFixed(2)}%)`));
    slot.style.transform = `perspective(1100px) rotateX(${((0.5 - y) * 7 * amp).toFixed(2)}deg) rotateY(${((x - 0.5) * 9 * amp).toFixed(2)}deg) scale(${lerp(1, 1.035, back(p, 1.4)).toFixed(4)})`;
  };
};

export const scenes: Record<string, Setup> = {
  "a-film": film,
  "a-weddings": weddings,
  "a-engagements": engagements,
  "a-birthdays": birthdays,
  "a-parties": parties,
  "a-housewarmings": housewarmings,
  "a-anniversaries": anniversaries,
  "a-template": template,
};
