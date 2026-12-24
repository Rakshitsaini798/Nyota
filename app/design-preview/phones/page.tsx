import type { Metadata } from "next";
import { Phones } from "./Phones";
import "./phones.css";

export const metadata: Metadata = {
  title: "Phone view | Nyota design preview",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Phones />;
}
