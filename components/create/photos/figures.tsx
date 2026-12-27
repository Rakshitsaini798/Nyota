import { Marigolds, pen } from "@/components/art";

/** Who stands in a frame that has no photo yet. */
export type Figure = "woman" | "man" | "anyone" | "couple" | "child" | "home" | "friends";

/** The hero's figures without faces, in its pinks, so that an empty frame is already a picture. */
const cloth = "#e8929f";
const light = "#f2b1b7";
const skin = "#f9cdc4";
const hair = "#b9596e";
const gold = "#f6b63a";
const ink = { ...pen, stroke: "#8e3b4e", strokeWidth: 1.5 } as const;

/** Each one is 200 wide, with the top of the head near 0 and the shoulders running down past 330. */
const Woman = () => (
  <>
    <path d="M100 4C50 4 37 54 38 108C32 200 18 280 6 420H194C182 280 168 200 162 108C163 54 150 4 100 4Z" fill={cloth} {...ink} />
    <path d="M44 420C46 290 46 200 60 152C70 132 86 127 100 134C114 127 130 132 140 152C154 200 154 290 156 420Z" fill={light} {...ink} />
    <path d="M85 108V131Q100 146 115 131V108" fill={skin} {...ink} />
    <path d="M100 26C74 26 65 50 67 76C69 101 84 121 100 121C116 121 131 101 133 76C135 50 126 26 100 26Z" fill={skin} {...ink} />
    <path d="M100 23C68 21 58 48 62 84C69 66 87 58 100 36C113 58 131 66 138 84C142 48 132 21 100 23Z" fill={hair} />
    <path d="M100 4C56 4 44 48 46 104C51 74 63 23 100 23C137 23 149 74 154 104C156 48 144 4 100 4Z" fill={cloth} {...ink} />
    <path d="M48 94C53 66 65 19.5 100 19.5C135 19.5 147 66 152 94" fill="none" stroke={gold} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
    <path d="M100 27V42" stroke={gold} strokeWidth="2.2" />
    <circle cx="100" cy="46" r="4.6" fill={gold} />
    <path d="M72 142Q100 178 128 142" fill="none" stroke={gold} strokeWidth="4" strokeDasharray="1 7" strokeLinecap="round" />
  </>
);

const Man = () => (
  <>
    <path d="M14 420C18 270 20 182 58 150C78 136 122 136 142 150C180 182 182 270 186 420Z" fill={light} {...ink} />
    <path d="M100 166V420" {...ink} strokeWidth="1.3" />
    {[194, 224, 254].map((y) => (
      <circle key={y} cx="108" cy={y} r="3.4" fill={gold} />
    ))}
    <path d="M136 146C158 158 170 186 174 226L184 420H150L118 156Z" fill={cloth} {...ink} />
    <path d="M84 112V138L100 156L116 138V112" fill={skin} {...ink} />
    <path d="M79 136C88 150 95 157 100 159C105 157 112 150 121 136L128 146L104 175H96L72 146Z" fill={cloth} {...ink} />
    <path d="M100 34C74 34 67 58 68 82C70 108 84 127 100 127C116 127 130 108 132 82C133 58 126 34 100 34Z" fill={skin} {...ink} />
    <path d="M60 66C52 34 72 6 104 6C134 6 150 32 141 66C118 53 84 53 60 66Z" fill={cloth} {...ink} />
    <path d="M61 62C80 34 108 22 137 28M65 47C82 26 104 14 129 16M72 60C94 43 122 41 141 50" fill="none" stroke={gold} strokeWidth="2.6" strokeLinecap="round" />
    <path d="M139 56C161 66 167 96 161 128C153 122 149 112 149 100C145 86 141 76 133 66Z" fill={cloth} {...ink} />
    <path d="M101 25C93 6 99 -13 111 -21C113 -4 113 12 105 25Z" fill={hair} {...ink} strokeWidth="1.3" />
    <circle cx="103" cy="29" r="6" fill={gold} />
  </>
);

const Anyone = ({ long = false }: { long?: boolean }) => (
  <>
    {long && <path d="M100 12C56 12 48 54 52 96C54 130 46 156 42 176C64 190 136 190 158 176C154 156 146 130 148 96C152 54 144 12 100 12Z" fill={hair} />}
    <path d="M12 420C18 270 22 186 60 152C80 138 120 138 140 152C178 186 182 270 188 420Z" fill={light} {...ink} />
    <path d="M85 106V138Q100 154 115 138V106" fill={skin} {...ink} />
    <path d="M100 26C74 26 66 52 68 78C70 103 84 123 100 123C116 123 130 103 132 78C134 52 126 26 100 26Z" fill={skin} {...ink} />
    <path d="M100 14C64 12 52 44 60 88C64 70 78 60 92 52C112 56 128 66 140 88C148 44 136 16 100 14Z" fill={hair} />
    <path d="M72 143C84 172 116 172 128 143L144 153C126 196 74 196 56 153Z" fill={cloth} {...ink} />
  </>
);

const Child = () => (
  <>
    <path d="M18 420C24 270 30 188 66 156C84 144 116 144 134 156C170 188 176 270 182 420Z" fill={light} {...ink} />
    <path d="M86 128V146Q100 158 114 146V128" fill={skin} {...ink} />
    <circle cx="100" cy="96" r="47" fill={skin} {...ink} />
    <path d="M100 42C66 42 48 66 52 102C60 84 80 78 90 66C106 76 134 80 148 102C152 66 134 42 100 42Z" fill={hair} />
    <path d="M100 -22L132 54C112 62 88 62 68 54Z" fill={cloth} {...ink} />
    <path d="M88 8L118 20M79 30L128 46" stroke={gold} strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="100" cy="-24" r="8.5" fill={gold} {...ink} strokeWidth="1.3" />
    <path d="M72 160Q100 190 128 160" fill="none" stroke={gold} strokeWidth="4" strokeDasharray="1 7" strokeLinecap="round" />
  </>
);

const Home = () => (
  <>
    <path d="M118 340V150L250 70L382 150V340Z" fill={light} {...ink} />
    <path d="M92 164L250 62L408 164L394 180L250 88L106 180Z" fill={cloth} {...ink} />
    <path d="M208 340V212A42 42 0 0 1 292 212V340Z" fill={cloth} {...ink} />
    <path d="M250 171V340" {...ink} strokeWidth="1.3" />
    <circle cx="241" cy="262" r="3.6" fill={gold} />
    <circle cx="259" cy="262" r="3.6" fill={gold} />
    {[146, 318].map((x) => (
      <g key={x}>
        <path d={`M${x} 256V216A18 18 0 0 1 ${x + 36} 216V256Z`} fill={skin} {...ink} />
        <path d={`M${x + 18} 198V256M${x} 230H${x + 36}`} {...ink} strokeWidth="1.2" />
      </g>
    ))}
    <circle cx="250" cy="130" r="13" fill={skin} {...ink} />
    <Marigolds
      r={5.4}
      at={[
        [208, 196],
        [214, 204],
        [223, 210],
        [233, 213],
        [243, 214],
        [254, 214],
        [265, 213],
        [276, 210],
        [285, 204],
        [292, 196],
      ]}
    />
  </>
);

/** Where each one stands in the opening of its frame. */
const at = (x: number, y: number, s: number) => ({ transform: `translate(${x} ${y}) scale(${s})` });
export function Silhouette({ of }: { of: Figure }) {
  if (of === "home") return <Home />;
  if (of === "child")
    return (
      <g {...at(55, 84, 1.1)}>
        <Child />
      </g>
    );
  if (of === "friends")
    return (
      <>
        <g {...at(6, 122, 0.7)}>
          <Anyone long />
        </g>
        <g {...at(124, 114, 0.7)}>
          <Anyone />
        </g>
        <g {...at(63, 156, 0.74)}>
          <Anyone long />
        </g>
      </>
    );
  if (of === "couple")
    return (
      <>
        <g {...at(38, 88, 1.08)}>
          <Woman />
        </g>
        <g {...at(250, 80, 1.08)}>
          <Man />
        </g>
      </>
    );
  const One = { woman: Woman, man: Man, anyone: Anyone }[of];
  return (
    <g {...at(10, of === "man" ? 74 : 68, 1.2)}>
      <One />
    </g>
  );
}
