import type { ReactNode } from "react";
import { VideoSlot } from "@/components/VideoSlot";
import { Live } from "../Live";
import { byId } from "../shared";
import { Bride, c, Groom, hang, Marigolds, pen } from "./cast";
import { foil, Play } from "./Film";

/** The drawn frames before and after each video on its strip. */
const Stills = ({ box, className, children }: { box: string; className: string; children: ReactNode[] }) => (
  <span data-p="still" aria-hidden="true" className={`a-stills ${className}`}>
    {children.map((scene, i) => (
      <svg key={i} viewBox={box} fill="none">
        {scene}
      </svg>
    ))}
  </span>
);

const Lanterns = () => (
  <>
    <path d="M0 0H640V360H0Z" fill={c.butter} />
    <path d="M0 292Q160 250 320 286T640 270V360H0Z" fill={c.spring} {...pen} />
    {[
      [90, 96, c.deep],
      [214, 150, c.teal],
      [336, 84, c.coral],
      [452, 168, c.lilac],
      [562, 104, c.gold],
    ].map(([x, y, f]) => (
      <g key={x}>
        <path d={`M${x} 0V${y}`} {...pen} />
        <path d={`M${Number(x) - 24} ${y}H${Number(x) + 24}Q${Number(x) + 52} ${Number(y) + 44} ${Number(x) + 24} ${Number(y) + 88}H${Number(x) - 24}Q${Number(x) - 52} ${Number(y) + 44} ${Number(x) - 24} ${y}Z`} fill={f as string} {...pen} />
        <path d={`M${x} ${y}V${Number(y) + 88}M${Number(x) - 12} ${y}Q${Number(x) - 26} ${Number(y) + 44} ${Number(x) - 12} ${Number(y) + 88}M${Number(x) + 12} ${y}Q${Number(x) + 26} ${Number(y) + 44} ${Number(x) + 12} ${Number(y) + 88}`} {...pen} strokeWidth="1.2" />
      </g>
    ))}
  </>
);

const Bunting = () => (
  <>
    <path d="M0 0H640V360H0Z" fill={c.aqua} />
    {[60, 170].map((y, r) => (
      <g key={y}>
        <path d={`M-10 ${y - 40}Q320 ${y + 90} 650 ${y - 40}`} {...pen} />
        {hang(-10, y - 40, 650, y - 40, 32, 13).map(([x, by], i) => (
          <path key={i} d={`M${x - 22} ${by - 2}H${x + 22}L${x} ${by + 50}Z`} fill={[c.deep, c.gold, c.paper, c.coral][(i + r) % 4]} {...pen} />
        ))}
      </g>
    ))}
    <path d="M250 360V286H390V360M270 286V244H370V286" fill={c.rose} {...pen} />
    <path d="M320 244V206" {...pen} strokeWidth="7" />
    <path d="M320 204C309 196 311 182 321 168C331 182 331 196 320 204Z" fill={c.gold} {...pen} />
  </>
);

const Diyas = () => (
  <>
    <path d="M0 0H640V360H0Z" fill={c.lilac} />
    <path d="M0 250H640V360H0Z" fill={c.plum} />
    {[80, 200, 320, 440, 560].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i % 2 ? 262 : 236})`}>
        <circle r="62" cy="-34" fill={c.butter} />
        <path d="M0 -8C-18 -24 -14 -48 2 -72C20 -48 18 -24 0 -8Z" fill={c.coral} {...pen} />
        <path d="M-44 -12Q0 10 44 -12Q36 34 0 34Q-36 34 -44 -12Z" fill={c.gold} {...pen} />
      </g>
    ))}
  </>
);

const Gate = () => (
  <>
    <path d="M0 0H360V640H0Z" fill={c.rose} />
    <path d={`M0 0H360V640H0ZM0 640${foil(50, 120, 260, 520, 9)}Z`} fillRule="evenodd" fill={c.deep} {...pen} />
    <path d={foil(66, 140, 228, 500, 9)} stroke={c.gold} strokeWidth="6" />
    {[78, 146, 214, 282].map((x, i) => (
      <Marigolds key={x} r={11} at={Array.from({ length: i % 3 ? 9 : 17 }, (_, j) => [x, 190 + j * 21])} />
    ))}
  </>
);

const Couple = () => (
  <>
    <path d="M0 0H360V640H0Z" fill={c.peach} />
    <circle cx="180" cy="250" r="140" fill={c.butter} />
    <path d="M0 560Q180 530 360 560V640H0Z" fill={c.spring} {...pen} />
    <g transform="translate(22 128) scale(.86)">
      <Bride />
      <g transform="translate(164 0)">
        <Groom />
      </g>
    </g>
  </>
);

function Name({ id }: { id: string }) {
  const t = byId[id];
  return (
    <span className="a-tpl-name">
      <span className="display">{t.title}</span>
      <span>{t.occasion}. Placeholder name</span>
    </span>
  );
}

const Bar = () => (
  <span className="a-scrub" aria-hidden="true">
    <Play />
    <span className="a-run">
      <i data-p="run" />
      <i data-p="knob" />
    </span>
  </span>
);

const Strip = ({ id, className, before, after }: { id: string; className: string; before: ReactNode[]; after: ReactNode[] }) => {
  const wide = byId[id].ratio === "16:9";
  const box = wide ? "0 0 640 360" : "0 0 360 640";
  return (
    <li className={`a-strip ${className}`} data-strip={wide ? 1 : -1}>
      <Live scene="a-template" href={`/templates/${id}`}>
        <span aria-hidden="true" className="a-holes">
          <span data-holes="">
            <i data-p="holes" />
          </span>
        </span>
        <Stills box={box} className="a-before">
          {before}
        </Stills>
        <span className="a-tpl-slot" data-p="slot">
          <VideoSlot video={byId[id]} label="Template video" />
        </span>
        <Stills box={box} className="a-after">
          {after}
        </Stills>
        <Bar />
        <Name id={id} />
      </Live>
    </li>
  );
};

/** Featured templates, still on the reels they were cut from. */
export function Reels() {
  return (
    <section className="a-reels">
      <div className="a-reels-head">
        <h2 className="display">
          Start with a film <em>you already love</em>
        </h2>
        <p>Change the names, the date and the music. The rest is ready.</p>
        <a href="/templates" className="a-link">
          View all templates
        </a>
      </div>
      {/* On phones all the templates share one long reel */}
      <div aria-hidden="true" data-long="" className="a-long">
        <span className="a-holes">
          <i />
        </span>
      </div>
      <ul>
        <Strip id="template-3" className="a-strip-1" before={[<Diyas key="d" />, <Lanterns key="l" />]} after={[<Bunting key="b" />, <Diyas key="d" />]} />
        <Strip id="template-1" className="a-strip-2" before={[<Couple key="c" />, <Gate key="g" />]} after={[<Couple key="c" />, <Gate key="g" />]} />
        <li className="a-pocket" data-pocket="">
          <Live scene="a-template" href="/templates/template-2">
            <span className="a-tpl-slot a-pocket-phone" data-p="slot">
              <VideoSlot video={byId["template-2"]} label="Template video" />
            </span>
            <Bar />
            <Name id="template-2" />
          </Live>
        </li>
      </ul>
    </section>
  );
}
