import type { Metadata } from "next";
import { Switcher } from "./Switcher";
import { Version } from "./Version";
import "./preview.css";

export const metadata: Metadata = {
  title: "Design preview | Nyota",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Switcher a={<Version v="a" />} b={<Version v="b" />} c={<Version v="c" />} />;
}
