import { clamp, inOut, lerp, out, seg } from "../geom";

/**
 * A flipbook. Its place in the story is `at`, from 0 to 1. Scrolling moves it
 * and so does the slider: the slider only adds a difference to what scrolling
 * says, so the two never fight and the pages never jump.
 */
export const PAGES = 28;
type Sheet = { bird: SVGElement; wingF: SVGElement; wingB: SVGElement; note: SVGElement; flap: SVGElement; flapB: SVGElement; card: SVGElement; play: SVGElement; cloud: SVGElement; petals: SVGElement; num: SVGElement };

/** Draws one page. Each page is a still picture, as in a real flipbook. */
function draw(s: Sheet, i: number) {
  const v = i / (PAGES - 1);
  const set = (el: SVGElement, t: string) => el.setAttribute("transform", t);
  const fly = out(seg(v, 0, 0.44));
  const away = seg(v, 0.5, 0.82);
  const bx = lerp(-60, 330, fly) + away * away * 520;
  const by = 200 - Math.sin(fly * Math.PI) * 70 - 26 * fly - away * 220;
  const beat = Math.cos(i * 1.9);
  set(s.bird, `translate(${bx.toFixed(1)} ${(by + beat * 7).toFixed(1)}) rotate(${lerp(-10, -4, fly) - away * 14})`);
  set(s.wingF, `translate(-6 -8) rotate(${lerp(-30, 26, (beat + 1) / 2).toFixed(1)}) scale(1 ${lerp(-0.55, 1, (beat + 1) / 2).toFixed(3)})`);
  set(s.wingB, `translate(4 -10) rotate(${lerp(-14, 34, (beat + 1) / 2).toFixed(1)}) scale(.86 ${lerp(-0.5, 0.92, (beat + 1) / 2).toFixed(3)})`);
  // The envelope hangs from the beak, is let go, lands and opens
  const drop = seg(v, 0.44, 0.6);
  const x = drop ? lerp(424, 360, inOut(drop)) : bx + 94;
  const y = drop ? lerp(172, 300, drop * drop) : by + beat * 7 + 16;
  const big = lerp(0.34, 1, inOut(seg(v, 0.46, 0.64)));
  set(s.note, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(12 * (1 - drop) + Math.sin(drop * 6) * 8 * (1 - drop)).toFixed(1)}) scale(${big.toFixed(3)})`);
  const open = seg(v, 0.62, 0.74);
  // Shut, the flap is in front of the card; once open it stands behind it
  set(s.flap, `translate(0 -62) scale(1 ${Math.max(0.001, 1 - open * 2).toFixed(3)})`);
  set(s.flapB, `translate(0 -62) scale(1 ${Math.max(0.001, open * 2 - 1).toFixed(3)})`);
  s.flap.style.visibility = open < 0.5 ? "" : "hidden";
  s.flapB.style.visibility = open > 0.5 ? "" : "hidden";
  const rise = out(seg(v, 0.7, 0.92));
  set(s.card, `translate(0 ${lerp(-6, -112, rise).toFixed(1)}) scale(${lerp(0.92, 1.18, rise).toFixed(3)})`);
  s.card.style.visibility = open > 0.5 ? "" : "hidden";
  const go = out(seg(v, 0.84, 0.98));
  set(s.play, `scale(${Math.max(0.001, go).toFixed(3)})`);
  set(s.cloud, `translate(${(-v * 260).toFixed(1)} 0)`);
  const burst = out(seg(v, 0.78, 1));
  [...s.petals.children].forEach((p, k) => {
    const a = (k / s.petals.childElementCount) * Math.PI * 2;
    const r = lerp(40, 190 + (k % 3) * 44, burst);
    p.setAttribute("transform", `translate(${(360 + Math.cos(a) * r * 1.25).toFixed(1)} ${(196 + Math.sin(a) * r * 0.8 + burst * burst * 40).toFixed(1)}) rotate(${(k * 50 + burst * 200).toFixed(0)}) scale(${(Math.min(1, burst * 3) * (1 - seg(burst, 0.9, 1) * 0.2)).toFixed(3)})`);
  });
  s.petals.style.visibility = burst ? "" : "hidden";
  s.num.textContent = String(i + 1);
}

const books = new WeakMap<HTMLElement, ReturnType<typeof make>>();
export const book = (root: HTMLElement) => books.get(root) ?? books.set(root, make(root)).get(root)!;

function make(root: HTMLElement) {
  const sheets = [...root.querySelectorAll<SVGSVGElement>("[data-sheet]")].map((svg) => Object.fromEntries(["bird", "wingF", "wingB", "note", "flap", "flapB", "card", "play", "cloud", "petals", "num"].map((n) => [n, svg.querySelector(`[data-b="${n}"]`)])) as unknown as Sheet);
  const page = root.querySelector<HTMLElement>("[data-page]")!;
  const over = root.querySelector<HTMLElement>("[data-over]")!;
  const slider = root.querySelector<HTMLInputElement>("input")!;
  const fill = root.querySelector<HTMLElement>("[data-fill]")!;
  const shown = [-1, -1];
  let scroll = 0;
  let own = 0;
  let calm = false;

  const show = () => {
    const at = clamp(scroll + own);
    const v = at * (PAGES - 1);
    const i = Math.min(PAGES - 1, Math.floor(v + 0.0001));
    // The sheet on top lifts during the last half of its turn, so every page is held for a moment
    const lift = calm || i === PAGES - 1 ? 0 : seg(v - i, 0.42, 1);
    [Math.min(PAGES - 1, i + 1), i].forEach((n, k) => {
      if (shown[k] !== n) draw(sheets[k], (shown[k] = n));
    });
    const turn = -176 * lift * lift;
    page.style.transform = `perspective(3800px) rotateX(${(-turn).toFixed(2)}deg)`;
    page.style.visibility = lift < 0.7 ? "" : "hidden";
    over.style.transform = `perspective(3800px) rotateX(${(-turn).toFixed(2)}deg)`;
    over.style.visibility = lift >= 0.7 ? "" : "hidden";
    fill.style.transform = `scaleX(${at.toFixed(4)})`;
    if (document.activeElement !== slider || !held) slider.value = String(at);
  };
  let held = false;
  return {
    scroll(q: number) {
      scroll = q;
      show();
    },
    /** For the slider. */
    drag(v: number) {
      own = v - scroll;
      show();
    },
    hold(on: boolean) {
      held = on;
    },
    still(on: boolean) {
      calm = on;
    },
  };
}
