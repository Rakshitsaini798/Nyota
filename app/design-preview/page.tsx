import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { WorldA } from "./a/World";
import { WorldB } from "./b/World";
import { WorldC } from "./c/World";
import { Switcher } from "./Switcher";
import "./a/a.css";
import "./b/b.css";
import "./c/c.css";
import "./preview.css";

// The italic of the chosen font, used by version A
const italic = Newsreader({ variable: "--font-news-italic", subsets: ["latin"], style: "italic", axes: ["opsz"] });

export const metadata: Metadata = {
  title: "Design preview | Nyota",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={italic.variable}>
      <Switcher a={<WorldA />} b={<WorldB />} c={<WorldC />} />
    </div>
  );
}
