import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { Closing } from "@/components/home/Closing";
import { How } from "@/components/home/How";
import { Occasions } from "@/components/home/occasions/Occasions";
import { Personal } from "@/components/home/Personal";
import { Rise } from "@/components/home/Rise";
import { Templates } from "@/components/home/Templates";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "@/components/home/home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <SiteHeader current="/" />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Occasions />
        <Templates />
        <How />
        <Personal />
        <Closing />
      </main>
      <SiteFooter soft />
      <Rise />
    </>
  );
}
