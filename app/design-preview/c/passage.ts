import { inOut, lerp, out, rng, seg } from "../geom";
import { pin, place, type Track } from "../scroll";
import { arch, merlons, seas, shore } from "./art";

/**
 * The walk through the palace. Everything is measured in gate units: the
 * doorway is 300 wide, stands on 0 and is seen from an eye 200 above the floor.
 * A wall `d` away from a camera at `cam` is drawn 1 / (d - cam) times its size.
 */
const EYE = 200;
const NIGHT = "#17132a";
const GOLD = "#ffc777";

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const [p, q] = [rgb(a), rgb(b)];
  return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], t))).join(" ")})`;
};
const sheet = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return [c, c.getContext("2d")!] as const;
};

/** Each hall behind the gate has a light of its own. */
const halls = ["#d9743f", "#2f8f8d", "#c4506c", "#f0a63c"];

function drawings() {
  const hole = arch(-150, 0, 300, -300);
  const edge = arch(-182, 0, 364, -306);
  const petals = (x: number, y: number, r: number) =>
    Array.from({ length: 10 }, (_, i) => {
      const a = (i * Math.PI) / 5;
      const [px, py] = [x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62];
      return `M${px + r * 0.26} ${py}A${r * 0.26} ${r * 0.26} 0 1 1 ${px - r * 0.26} ${py}A${r * 0.26} ${r * 0.26} 0 1 1 ${px + r * 0.26} ${py}Z`;
    }).join("");
  const diamonds = Array.from({ length: 61 }, (_, i) => `M${(i - 30) * 26} -601l7 8l-7 8l-7 -8Z`).join("");
  return {
    hole: new Path2D(hole),
    edge: new Path2D(edge),
    inner: new Path2D(`M-4000 -4000H4000V0H-4000Z${hole}`),
    front: new Path2D(`${merlons(-2106, -608, 4212, 81, 36)}M-4000 -610H4000V0H-4000Z${hole}`),
    ring: new Path2D(edge + hole),
    posts: new Path2D("M-224 0H-182V-318H-224ZM182 0H224V-318H182ZM-232 0V-24H-176V0ZM176 0V-24H232V0ZM-232 -316V-338H-174V-316ZM174 -316V-338H232V-316Z"),
    frame: new Path2D("M-250 0V-566H250V0M-262 0V-577H262V0"),
    roses: new Path2D(petals(-198, -512, 28) + petals(198, -512, 28)),
    lace: new Path2D(diamonds),
    swag: new Path2D("M-150 -322Q-78 -258 0 -304Q78 -258 150 -322"),
    lamp: new Path2D("M-11 0H11L20 20Q27 44 11 62H-11Q-27 44 -20 20Z"),
    cap: new Path2D("M-15 2Q-10 -14 0 -20Q10 -14 15 2ZM-13 60H13L8 70H-8Z"),
    ribs: new Path2D("M-6 0Q-15 24 -6 62M6 0Q15 24 6 62M-23 32H23"),
    flame: new Path2D("M0 0C-13 -8 -13 -24 -4 -36C-2 -28 4 -30 2 -46C14 -34 15 -10 0 0Z"),
    bowl: new Path2D("M-32 -4Q0 12 32 -4Q26 22 0 22Q-26 22 -32 -4Z"),
    seas: new Path2D(seas),
    shore: new Path2D(shore),
    float: new Path2D("M-34 -58Q0 -76 34 -58Q56 -10 38 56Q0 68 -38 56Q-56 -10 -34 -58Z"),
    foot: new Path2D("M-38 56Q0 68 38 56L34 64Q0 75 -34 64Z"),
  };
}

/** Soft round light, drawn once and stamped wherever it is needed. */
function glowSprite() {
  const [c, g] = sheet(256, 256);
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, "rgb(255 214 140 / 0.95)");
  r.addColorStop(0.24, "rgb(255 176 84 / 0.46)");
  r.addColorStop(0.6, "rgb(255 150 70 / 0.12)");
  r.addColorStop(1, "rgb(255 140 60 / 0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return c;
}

function lanternSprite(art: ReturnType<typeof drawings>, glow: HTMLCanvasElement) {
  const [c, g] = sheet(320, 320);
  g.drawImage(glow, 0, 0, 320, 320);
  g.translate(160, 160);
  g.scale(0.9, 0.9);
  const l = g.createLinearGradient(0, -70, 0, 66);
  l.addColorStop(0, "#ffe6ad");
  l.addColorStop(0.55, "#ffb04e");
  l.addColorStop(1, "#ef6a35");
  g.fillStyle = l;
  g.fill(art.float);
  g.fillStyle = "#8f2f2c";
  g.fill(art.foot);
  return c;
}

/** One carved leaf of the gate; the other is its mirror. */
function doorSprite(art: ReturnType<typeof drawings>, px: number) {
  const [c, g] = sheet(150 * px, 490 * px);
  g.scale(px, px);
  g.translate(150, 490);
  g.save();
  g.clip(art.hole);
  const w = g.createLinearGradient(0, -486, 0, 0);
  w.addColorStop(0, "#8a3a26");
  w.addColorStop(1, "#4e1d22");
  g.fillStyle = w;
  g.fillRect(-150, -490, 150, 490);
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 2; i++) {
      const [x, y] = [-141 + i * 66, -72 - j * 76];
      g.fillStyle = "#5f2422";
      g.fillRect(x, y, 57, 64);
      g.strokeStyle = "#a45a34";
      g.lineWidth = 2;
      g.strokeRect(x + 4, y + 4, 49, 56);
      g.fillStyle = "#c98a4a";
      g.beginPath();
      g.moveTo(x + 28.5, y + 14);
      g.lineTo(x + 44, y + 32);
      g.lineTo(x + 28.5, y + 50);
      g.lineTo(x + 13, y + 32);
      g.fill();
      g.fillStyle = "#ffd27a";
      g.beginPath();
      g.arc(x + 28.5, y + 32, 5, 0, 7);
      g.fill();
    }
  }
  g.strokeStyle = GOLD;
  g.lineWidth = 9;
  g.stroke(art.hole);
  g.fillStyle = "#c98a4a";
  g.fillRect(-7, -490, 7, 490);
  g.restore();
  g.strokeStyle = "#ffd27a";
  g.lineWidth = 5;
  g.beginPath();
  g.arc(-24, -196, 13, 0, 7);
  g.stroke();
  return c;
}

export function passage(section: HTMLElement): Track[] {
  const canvas = section.querySelector("canvas")!;
  const g = canvas.getContext("2d")!;
  const words = section.querySelector<HTMLElement>(".c-way")!;
  const art = drawings();
  const glow = glowSprite();
  const lantern = lanternSprite(art, glow);
  let door = glow;
  let [W, H, R, unit, eyeY, gateX] = [1, 1, 1, 1, 1, 0.5];
  let depths: number[] = [];
  let word = { x: 0, y: 0 };

  const r = rng(21);
  const motes = Array.from({ length: 46 }, () => ({ x: lerp(-128, 128, r()), y: lerp(-20, -380, r()), d: lerp(0.4, 0.94, r()), s: lerp(3, 9, r()) }));
  const stars = Array.from({ length: 90 }, () => [r(), r() ** 1.3, lerp(0.5, 1.6, r()), lerp(0.25, 0.9, r())]);
  const rills = Array.from({ length: 34 }, (_, i) => [r(), (i / 34) ** 1.5, lerp(0.05, 0.2, r()), r()]);
  const rise = Array.from({ length: 10 }, (_, i) => ({ x: [-0.36, 0.3, -0.2, 0.42, -0.45, -0.13, -0.04, 0.26, -0.29, 0.37][i], z: [0.9, 0.5, 0.42, 1.25, 0.34, 0.3, 0.62, 0.28, 0.26, 0.4][i], h: [0.62, 0.5, 0.36, 0.7, 0.3, 0.2, 0.5, 0.42, 0.18, 0.24][i], at: (i * 0.618) % 1 }));

  const stamp = (x: number, y: number, size: number, a: number) => {
    g.globalAlpha = a;
    g.drawImage(glow, x - size / 2, y - size / 2, size, size);
    g.globalAlpha = 1;
  };
  /** Gate units, centred on the eye, `s` times their size. */
  const at = (x: number, s: number) => g.setTransform(R * unit * s, 0, 0, R * unit * s, R * x, R * (eyeY + EYE * unit * s));
  const flat = () => g.setTransform(R, 0, 0, R, 0, 0);

  function lake(q: number, x: number, small: boolean) {
    const go = inOut(seg(q, 0.16, 0.86));
    const z = lerp(0.34, 1, go);
    const sky = g.createLinearGradient(0, 0, 0, eyeY);
    sky.addColorStop(0, "#150b23");
    sky.addColorStop(0.45, "#2a1236");
    sky.addColorStop(0.8, "#6f294c");
    sky.addColorStop(1, "#d0654c");
    g.fillStyle = sky;
    g.fillRect(0, 0, W, eyeY + 1);
    g.fillStyle = "#fff0cf";
    for (const [sx, sy, sr, a] of stars) {
      g.globalAlpha = a * go;
      g.fillRect(sx * W, sy * eyeY * 0.8, sr * 1.6, sr * 1.6);
    }
    g.globalAlpha = 1;
    const size = Math.min(H, W * 1.25);
    const mr = size * 0.19 * z;
    const [mx, my] = [x + (small ? 0.12 : 0.13) * W * z, eyeY - size * 0.33 * z];
    stamp(mx, my, mr * 6, 0.75);
    const moon = g.createRadialGradient(mx + mr * 0.2, my - mr * 0.28, 0, mx, my, mr * 1.4);
    moon.addColorStop(0, "#fff4d9");
    moon.addColorStop(0.5, "#ffd692");
    moon.addColorStop(1, "#ee8d5a");
    g.fillStyle = moon;
    g.beginPath();
    g.arc(mx, my, mr, 0, 7);
    g.fill();
    g.save();
    g.translate(mx - mr, my - mr);
    g.scale(mr / 200, mr / 200);
    g.fillStyle = "rgb(224 138 84 / 0.3)";
    g.fill(art.seas);
    g.restore();

    const water = g.createLinearGradient(0, eyeY, 0, H);
    water.addColorStop(0, "#c05f50");
    water.addColorStop(0.1, "#7a2f50");
    water.addColorStop(0.45, "#33194a");
    water.addColorStop(1, NIGHT);
    g.fillStyle = water;
    g.fillRect(0, eyeY, W, H - eyeY + 1);
    const deep = H - eyeY;
    g.save();
    g.translate(x - W * 0.04 * z, eyeY);
    const k = (Math.max(W, H * 0.8) / 1000) * z * (small ? 1.15 : 1);
    g.scale(k, k);
    g.fillStyle = "#33153a";
    g.fill(art.shore);
    g.fillStyle = "#ffc777";
    for (const w of [-262, -242, -128, -316]) g.fillRect(w, -42 + ((w * 7) % 9), 5, 9);
    g.scale(1, -0.5);
    g.globalAlpha = 0.5;
    g.fillStyle = "#33153a";
    g.fill(art.shore);
    g.restore();
    // The moon lies down on the water, broken into strokes that slide as you move
    g.fillStyle = "#ffd692";
    for (let j = 0; j < 26; j++) {
      const v = (j + 0.6) / 26;
      const w = mr * lerp(0.95, 0.5, v) * (0.55 + 0.45 * Math.sin(j * 2.3 + q * 16) ** 2) * (1 + v * 0.6);
      g.globalAlpha = 0.8 * (1 - v) ** 1.15;
      g.beginPath();
      g.ellipse(mx + Math.sin(j * 1.9 + q * 20) * mr * 0.14, eyeY + v ** 1.35 * deep * 0.94, w, (1.1 + v * 4.6) * (size / 900), 0, 0, 7);
      g.fill();
    }
    g.strokeStyle = "#ffb98a";
    g.lineWidth = 1.5;
    for (const [rx, ry, rw, ra] of rills) {
      g.globalAlpha = 0.42 * (1 - ry) * go;
      const px = ((rx + q * (ra > 0.5 ? 0.12 : -0.12) + 1) % 1.2) - 0.1;
      g.beginPath();
      g.moveTo(px * W, eyeY + 6 + ry * deep);
      g.lineTo((px + rw * (0.4 + ry)) * W, eyeY + 6 + ry * deep);
      g.stroke();
    }
    // Lanterns leave the water, and their light goes the other way
    for (const l of rise.slice(0, small ? 7 : 10)) {
      const up = out(seg(q, 0.5 + l.at * 0.2, 1 + l.at * 0.1));
      if (!up) continue;
      const s = size * 0.2 * l.z * lerp(0.7, 1, z);
      const lx = x + l.x * W * lerp(0.7, 1, z) + Math.sin(q * 7 + l.at * 9) * s * 0.12;
      const line = eyeY + deep * 0.62 * l.z ** 1.3;
      const h = up * (line - eyeY * (1 - l.h) + s * 0.1);
      g.globalAlpha = Math.min(1, up * 5);
      g.drawImage(lantern, lx - s / 2, line - h - s / 2, s, s);
      const dip = h * 0.42 + s * 0.3;
      const seen = Math.max(0, 1 - dip / (deep * 1.15)) * 0.8;
      for (let j = 0; j < 7; j++) {
        // Seven slices of the same lantern, upside down and nudged apart
        g.globalAlpha = Math.min(1, up * 5) * seen * (1 - j * 0.09);
        const cut = 320 / 7;
        g.drawImage(lantern, 0, 320 - (j + 1) * cut, 320, cut, lx - s / 2 + Math.sin(j * 2.2 + q * 22) * s * 0.05, line + dip + (j - 3.5) * s * 0.11, s, s * 0.082);
      }
    }
    g.globalAlpha = 1;
  }

  function floor(cam: number, x: number, lit: number) {
    const last = depths[depths.length - 1];
    const top = eyeY + (EYE * unit) / (last - cam);
    if (top >= H) return;
    const f = g.createLinearGradient(0, top, 0, H);
    f.addColorStop(0, mix("#2b1230", "#d9743f", lit));
    f.addColorStop(0.3, mix("#260f2a", "#8f3c40", lit));
    f.addColorStop(1, mix("#1d0e25", "#3a1a38", lit));
    g.fillStyle = f;
    g.fillRect(0, top, W, H - top);
    const near = cam + 0.16;
    const spot = (X: number, d: number) => [x + (X * unit) / (d - cam), eyeY + (EYE * unit) / (d - cam)] as const;
    const run = (a: number, b: number, c: string) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(...spot(a, last));
      g.lineTo(...spot(b, last));
      g.lineTo(...spot(b, near));
      g.lineTo(...spot(a, near));
      g.fill();
    };
    g.strokeStyle = mix("#4a2142", "#ffd08a", lit);
    g.globalAlpha = 0.34;
    g.lineWidth = 1.5;
    g.beginPath();
    for (let i = -7; i <= 7; i++) {
      g.moveTo(...spot(i * 76, last));
      g.lineTo(...spot(i * 76, near));
    }
    for (let d = Math.ceil(near / 0.14) * 0.14; d < last; d += 0.14) {
      const [, y] = spot(0, d);
      g.moveTo(0, y);
      g.lineTo(W, y);
    }
    g.stroke();
    g.globalAlpha = 1;
    run(-66, 66, mix("#4a1a34", "#a83250", lit));
    run(-66, -58, mix("#5b2a4c", GOLD, lit));
    run(58, 66, mix("#5b2a4c", GOLD, lit));
  }

  function wall(i: number, s: number, x: number, lit: number, q: number) {
    const front = i === 0;
    const hue = front ? "#6d2b45" : halls[(i - 1) % halls.length];
    at(x, s);
    const f = g.createRadialGradient(0, -380, 60, 0, -300, front ? 900 : 620);
    f.addColorStop(0, mix("#2a1233", hue, front ? 0.35 + lit * 0.65 : lit));
    f.addColorStop(0.45, mix("#23102d", hue, front ? 0.2 + lit * 0.35 : lit * 0.5));
    f.addColorStop(1, front ? "#33173b" : "#1d0e25");
    g.fillStyle = f;
    g.fill(front ? art.front : art.inner, "evenodd");
    const line = mix("#5b2a4c", GOLD, front ? 0.45 + lit * 0.55 : lit);
    g.fillStyle = mix("#38193a", "#ffb760", lit * 0.3);
    g.fill(art.ring, "evenodd");
    g.fillStyle = mix("#38193a", front ? "#8e3b4e" : hue, 0.2 + lit * 0.6);
    g.fill(art.posts);
    g.strokeStyle = line;
    g.lineWidth = 2.5;
    g.stroke(art.posts);
    g.stroke(art.frame);
    g.stroke(art.edge);
    g.lineWidth = 6;
    g.stroke(art.hole);
    g.fillStyle = mix("#532748", "#ffb760", front ? 0.3 + lit * 0.7 : lit);
    g.fill(art.roses);
    g.fill(art.lace);
    if (front) {
      // The ground outside, and three steps
      g.fillStyle = NIGHT;
      g.fillRect(-4000, 0, 8000, 900);
      [
        [250, 0, "#4b2039"],
        [292, 15, "#3d1b3c"],
        [340, 31, "#2c1534"],
      ].forEach(([w, y, c]) => {
        g.fillStyle = c as string;
        g.fillRect(-(w as number), y as number, (w as number) * 2, 17);
        g.fillStyle = line;
        g.fillRect(-(w as number), y as number, (w as number) * 2, 2);
      });
    }
    // Marigolds across the opening. What hangs overhead leaves our sight once we are under it
    g.globalAlpha = 1 - seg((150 * unit * s) / (W / 2), 1.3, 1.9);
    g.lineCap = "round";
    g.lineWidth = 15;
    g.setLineDash([0, 27]);
    for (const [c, o] of [
      ["#f08a2c", 0],
      ["#ffc24f", 13.5],
    ] as const) {
      g.strokeStyle = mix("#6b3a3c", c, front ? 0.6 + lit * 0.4 : lit);
      g.lineDashOffset = o;
      g.stroke(art.swag);
    }
    g.setLineDash([]);
    g.lineCap = "butt";
    // The hall lamp
    if (!front) {
      g.save();
      g.translate(0, -486);
      g.rotate(Math.sin(q * 26 + i * 2) * 0.05);
      g.strokeStyle = line;
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, 60);
      g.stroke();
      g.translate(0, 78);
      if (lit) {
        g.globalCompositeOperation = "screen";
        const seen = g.globalAlpha;
        stamp(0, 32, 620, lit * 0.62 * seen);
        g.globalAlpha = seen;
        g.globalCompositeOperation = "source-over";
      }
      g.fillStyle = mix("#5b2a4c", "#ffe9b8", lit);
      g.fill(art.lamp);
      g.strokeStyle = mix("#38193a", "#d98a3f", lit);
      g.lineWidth = 2;
      g.stroke(art.ribs);
      g.fillStyle = mix("#6b3457", "#b8683a", lit);
      g.fill(art.cap);
      g.restore();
    }
    g.globalAlpha = 1;
    // Two diyas keep the threshold
    for (const side of [-1, 1]) {
      for (const [dx, dy, ds] of front
        ? [
            [268, 12, 0.6],
            [312, 28, 0.72],
            [364, 46, 0.86],
          ]
        : [[250, 0, 0.7]]) {
        g.save();
        g.translate(side * dx, dy - 12);
        g.scale(ds, ds);
        const burn = front ? 1 : lit;
        g.globalCompositeOperation = "screen";
        stamp(0, -24, 190, burn * 0.75);
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "#ffd27a";
        g.globalAlpha = burn;
        g.fill(art.flame);
        g.globalAlpha = 1;
        g.fillStyle = mix("#4d2434", "#c8623a", burn);
        g.fill(art.bowl);
        g.restore();
      }
    }
    flat();
  }

  /** The two leaves swing away from us, drawn in slices so they turn in depth. */
  function doors(s: number, x: number, turn: number) {
    if (turn >= 1) return;
    const a = turn * 1.42;
    const n = 16;
    const k = unit * s;
    const [dw, dh] = [door.width / n, door.height];
    for (const side of [-1, 1]) {
      for (let i = n - 1; i >= 0; i--) {
        const edge = (u: number) => {
          const p = 1 / (1 + ((u * 150 * Math.sin(a)) / 820) * s);
          return [x + side * (150 - u * 150 * Math.cos(a)) * k * p, p] as const;
        };
        const [x1, p1] = edge(i / n);
        const [x2] = edge((i + 1) / n);
        const w = Math.abs(x2 - x1);
        g.save();
        g.translate(side < 0 ? Math.min(x1, x2) : Math.max(x1, x2), eyeY);
        g.scale(side < 0 ? 1 : -1, 1);
        g.drawImage(door, i * dw, 0, dw, dh, 0, (EYE - 490) * k * p1, w + 0.8, 490 * k * p1);
        g.restore();
      }
    }
  }

  return [
    {
      el: section,
      ...pin,
      rest: 0.19,
      fit({ vw, small }) {
        const stage = canvas.parentElement!;
        [W, H] = [vw, stage.clientHeight];
        const tall = small || W < H;
        R = Math.min(devicePixelRatio || 1, 2, Math.sqrt((small ? 1.5e6 : 3.6e6) / (W * H)));
        canvas.width = Math.round(W * R);
        canvas.height = Math.round(H * R);
        unit = tall ? Math.min((W * 0.62) / 300, (H * 0.5) / 500) : Math.min((H * 0.66) / 500, (W * 0.3) / 300);
        eyeY = H * (tall ? 0.83 : 0.86) - EYE * unit;
        gateX = tall ? 0.5 : 0.68;
        depths = small ? [1, 1.62, 2.24, 2.9] : [1, 1.5, 2, 2.55, 3.1];
        door = doorSprite(art, Math.min(2, unit * R * 1.25));
        const w = place(words, stage);
        word = { x: w.x, y: w.y };
      },
      draw(q, { small }) {
        const last = depths[depths.length - 1];
        const go = inOut(seg(q, 0.15, 0.84));
        const cam = go * (last - 0.115);
        const x = W * lerp(gateX, 0.5, inOut(seg(q, 0.12, 0.42)));
        const open = inOut(seg(q, 0.02, 0.25));
        const lamp = (i: number) => out(seg(q, 0.03 + i * 0.03, 0.12 + i * 0.03));
        flat();
        lake(q, x, small);
        floor(cam, x, lamp(1));
        for (let i = depths.length - 1; i >= 0; i--) {
          const gap = depths[i] - cam;
          if (gap < 0.1) continue;
          const s = 1 / gap;
          const k = unit * s;
          const past = 150 * k > Math.max(x, W - x) && EYE * k > H - eyeY && 100 * k > eyeY;
          if (past) continue;
          if (!i) {
            // Light waits behind the doors, then runs down the steps
            doors(s, x, open);
            g.globalCompositeOperation = "screen";
            stamp(x, eyeY + 60 * k, lerp(240, 900, open) * k, 0.4 + 0.25 * open);
            g.globalCompositeOperation = "source-over";
          }
          wall(i, s, x, i ? lamp(i) : open, q);
          if (!i) {
            const y = eyeY + EYE * k;
            const beam = g.createLinearGradient(0, y, 0, y + 260 * k);
            beam.addColorStop(0, `rgb(255 190 100 / ${(0.2 + 0.5 * open).toFixed(3)})`);
            beam.addColorStop(1, "rgb(255 150 80 / 0)");
            g.fillStyle = beam;
            g.globalCompositeOperation = "screen";
            const spread = lerp(10, 150, open);
            g.beginPath();
            g.moveTo(x - spread * k, y);
            g.lineTo(x + spread * k, y);
            g.lineTo(x + spread * 2.6 * k, y + 260 * k);
            g.lineTo(x - spread * 2.6 * k, y + 260 * k);
            g.fill();
            g.fillRect(x - 1.6 * k, eyeY - 270 * k, open < 0.02 ? 3.2 * k : 0, 470 * k);
            g.globalCompositeOperation = "source-over";
          }
        }
        // Specks of light hang in the halls and pass as we walk
        g.globalCompositeOperation = "screen";
        for (const m of motes) {
          const gap = m.d * last - cam;
          if (gap < 0.12 || open < 0.3) continue;
          const k = unit / gap;
          stamp(x + m.x * k, eyeY + (EYE + m.y - go * 40) * k, m.s * k * 1.8, Math.min(1, (gap - 0.12) * 5) * seg(open, 0.3, 1) * 0.85);
        }
        g.globalCompositeOperation = "source-over";
        // The words are painted on the wall, so they pass with it
        const gap = 1 - cam;
        const s = gap > 0.12 ? 1 / gap : 9;
        words.style.transform = cam || q > 0.12 ? `translate(${(x - W * gateX + (word.x - W * gateX) * (s - 1)).toFixed(1)}px, ${((word.y - eyeY) * (s - 1)).toFixed(1)}px) scale(${s.toFixed(4)})` : "";
        // They fade as they reach the edge, so no letter is ever cut
        const left = W * gateX + (word.x - W * gateX) * s;
        const seen = seg(left, small ? word.x * 0.15 : -W * 0.05, word.x * (small ? 0.75 : 0.65));
        words.style.opacity = seen < 1 ? seen.toFixed(3) : "";
        words.style.visibility = seen ? "" : "hidden";
      },
    },
  ];
}
