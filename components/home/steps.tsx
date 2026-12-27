/**
 * The three drawings in How it works. Each is 400 wide and 320 tall, starts at the
 * left edge and stands on the same line, so they read as one set.
 */
import type { ReactNode } from "react";
import { sample } from "@/content/sample";
import { Art, Bride, c, foil, Groom, hang, Marigolds, pen } from "../art";
import { Bloom, Leaf } from "./occasions/parts";

const fine = { ...pen, strokeWidth: 1.4 } as const;
const serif = { fontFamily: "var(--font-display)", fill: c.line, letterSpacing: "-0.02em" } as const;

/** One small invitation: a dark edge, a gold line, and its own picture. */
const Card = ({ at, w, h, fill, children }: { at: string; w: number; h: number; fill: string; children: ReactNode }) => (
  <g transform={at}>
    <rect width={w} height={h} rx="5" fill={fill} {...pen} />
    <rect x="8" y="8" width={w - 16} height={h - 16} rx="1.5" stroke={c.gold} strokeWidth="2.4" />
    {children}
  </g>
);

/** Three invitations. The one in front has been chosen. */
export const Choose = () => (
  <Art box="0 0 400 320">
    <g transform="translate(9 0)">
      <Card at="rotate(-7 66 316) translate(17 98)" w={132} h={206} fill={c.soft}>
        <path d={`${foil(24, 40, 84, 158, 7)}Z`} fill={c.paper} {...fine} />
        <Marigolds r={5.4} at={hang(14, 30, 118, 30, 13, 12)} />
        <path d="M66 190V140" stroke={c.leaf} strokeWidth="3" strokeLinecap="round" />
        <Leaf x={66} y={184} l={30} a={-58} />
        <Leaf x={66} y={184} l={30} a={58} />
        <Bloom x={66} y={122} r={25} fill={c.deep} />
      </Card>
      <Card at="rotate(7 326 316) translate(243 98)" w={132} h={206} fill={c.line}>
        <path d="M10 44Q38 70 66 44Q94 70 122 44" stroke={c.gold} strokeWidth="1.6" />
        {[
          [24, 54],
          [38, 57],
          [52, 54],
          [80, 54],
          [94, 57],
          [108, 54],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y + 5} r="4.6" fill={c.butter} />
        ))}
        {/* A reception: the chair on its stage */}
        <path d="M54 190V168M112 190V168" stroke={c.gold} strokeWidth="6" strokeLinecap="round" />
        <path d="M54 152V114C54 100 70 94 83 84C96 94 112 100 112 114V152Z" fill={c.gold} {...fine} />
        <path d="M62 152V117C62 107 74 103 83 95C92 103 104 107 104 117V152Z" fill={c.deep} {...fine} />
        <path d="M72 122L83 133L94 122M72 144L83 133L94 144" stroke={c.wine} strokeWidth="1.4" strokeLinecap="round" />
        <rect x="48" y="150" width="70" height="11" rx="5.5" fill={c.soft} {...fine} />
        <path d="M46 161H120V170H46Z" fill={c.gold} {...fine} />
        <path d="M34 192H124" stroke={c.gold} strokeWidth="4" strokeLinecap="round" />
      </Card>
      <rect x="109" y="25" width="174" height="291" rx="12" fill={c.paper} stroke={c.wine} strokeWidth="4" />
      <Card at="translate(118 34)" w={156} h={273} fill={c.paper}>
        <path d={`M22 263V120A56 56 0 0 1 134 120V263Z${foil(35, 78, 86, 185, 7)}Z`} fillRule="evenodd" fill={c.rose} {...fine} />
        <path d={foil(35, 78, 86, 185, 7)} stroke={c.gold} strokeWidth="3" />
        <path d="M78 20C72 25 72 31 78 37C84 31 84 25 78 20ZM56 29H67M89 29H100" fill={c.deep} stroke={c.deep} strokeWidth="1.4" strokeLinecap="round" />
        <Marigolds r={5.4} at={hang(24, 112, 132, 112, 17, 13)} />
        <path d="M78 262V204" stroke={c.leaf} strokeWidth="3" strokeLinecap="round" />
        <Leaf x={78} y={256} l={34} a={-52} />
        <Leaf x={78} y={256} l={34} a={52} />
        <Bloom x={78} y={188} r={30} fill={c.wine} />
      </Card>
      <circle cx="276" cy="34" r="22" fill={c.gold} {...pen} />
      <path d="M266 35L273.5 42L287 27" {...pen} strokeWidth="3.6" />
    </g>
  </Art>
);

/** The invitation's own three lines. The last is still being written. */
export const Fill = () => (
  <Art box="0 0 400 320">
    <rect x="2" y="16" width="290" height="300" rx="5" fill={c.paper} {...pen} />
    <rect x="13" y="27" width="268" height="278" rx="1.5" stroke={c.gold} strokeWidth="2.6" />
    <path d="M147 46C140 52 140 59 147 66C154 59 154 52 147 46ZM118 56H133M161 56H176" fill={c.deep} stroke={c.deep} strokeWidth="1.4" strokeLinecap="round" />
    <text x="147" y="121" textAnchor="middle" fontSize="41" fontStyle="italic" fontWeight="420" {...serif}>
      {sample.names[0]} <tspan fill={c.deep}>&amp;</tspan> {sample.names[1]}
    </text>
    <text x="42" y="188" fontSize="25" {...serif}>
      {sample.date}
    </text>
    <text x="42" y="248" fontSize="25" {...serif}>
      {sample.venue.slice(0, 12)}
    </text>
    <path d="M42 138H252M42 200H252M42 260H252" stroke={c.rose} strokeWidth="2" strokeLinecap="round" />
    <g transform="translate(186 250) rotate(47)">
      <path d="M0 0L-10 -30H10Z" fill={c.butter} {...pen} />
      <path d="M0 0L-3.4 -10H3.4Z" fill={c.line} />
      <path d="M-13 -30H13V-176C13 -190 -13 -190 -13 -176Z" fill={c.wine} {...pen} />
      <path d="M-13 -30H13V-48H-13Z" fill={c.gold} {...pen} />
      <path d="M-13 -150H13V-162H-13Z" fill={c.gold} {...pen} />
      <path d="M-5 -58V-140" stroke={c.rose} strokeWidth="3" strokeLinecap="round" />
    </g>
  </Art>
);

/** The finished video on a phone, and the first reply. */
export const Share = () => (
  <Art box="0 0 400 320">
    <rect x="2" y="4" width="188" height="312" rx="27" fill="#fff" {...pen} />
    <clipPath id="share-screen">
      <rect x="12" y="14" width="168" height="292" rx="18" />
    </clipPath>
    <g clipPath="url(#share-screen)">
      <path d="M12 14H180V306H12Z" fill={c.blush} />
      <path d="M20 280V152A76 76 0 0 1 172 152V280Z" fill={c.rose} {...fine} />
      <path d={`${foil(33, 86, 126, 194, 9)}Z`} fill={c.paper} stroke={c.gold} strokeWidth="3.4" />
      <Marigolds r={5.4} at={hang(22, 128, 170, 128, 20, 17)} />
      <g transform="translate(36.5 122) scale(0.322)" className="how-couple">
        <Bride />
        <g transform="translate(170 0)">
          <Groom />
        </g>
      </g>
      <path d="M12 274H180V306H12Z" fill={c.wine} {...fine} />
      <path d="M28 290H164" stroke={c.rose} strokeWidth="4" strokeLinecap="round" />
      <path d="M28 290H126" stroke={c.gold} strokeWidth="4" strokeLinecap="round" />
      <circle cx="126" cy="290" r="7" fill={c.gold} {...fine} />
    </g>
    <rect x="12" y="14" width="168" height="292" rx="18" {...fine} />
    <text x="96" y="57" textAnchor="middle" fontSize="25" fontStyle="italic" fontWeight="420" {...serif}>
      {sample.names[0]} <tspan fill={c.deep}>&amp;</tspan> {sample.names[1]}
    </text>
    <path d="M196 60H304A22 22 0 0 1 326 82V138A22 22 0 0 1 304 160H216L190 186L194 156A22 22 0 0 1 174 138V82A22 22 0 0 1 196 60Z" fill={c.soft} {...pen} />
    <path d="M250 142C222 124 212 111 218 96C224 82 243 82 250 97C257 82 276 82 282 96C288 111 278 124 250 142Z" fill={c.deep} {...pen} />
  </Art>
);
