import { pen } from "@/components/art";

/** Who stands in a frame that has no photo yet. */
export type Figure = "woman" | "man" | "anyone" | "couple";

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

const Anyone = () => (
  <>
    <path d="M12 420C18 270 22 186 60 152C80 138 120 138 140 152C178 186 182 270 188 420Z" fill={light} {...ink} />
    <path d="M85 106V138Q100 154 115 138V106" fill={skin} {...ink} />
    <path d="M100 26C74 26 66 52 68 78C70 103 84 123 100 123C116 123 130 103 132 78C134 52 126 26 100 26Z" fill={skin} {...ink} />
    <path d="M100 14C64 12 52 44 60 88C64 70 78 60 92 52C112 56 128 66 140 88C148 44 136 16 100 14Z" fill={hair} />
    <path d="M72 143C84 172 116 172 128 143L144 153C126 196 74 196 56 153Z" fill={cloth} {...ink} />
  </>
);

/** Where each one stands in the opening of its frame. */
const at = (x: number, y: number, s: number) => ({ transform: `translate(${x} ${y}) scale(${s})` });
export function Silhouette({ of }: { of: Figure }) {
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
