import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Suspense } from "react";
import { Forget } from "@/components/Forget";
import { SiteHeader } from "@/components/header/SiteHeader";
import { brand } from "@/content/brand";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });

const title = "Nyota | Video invitations for wedding celebrations";
const description = "Choose a template, add your names, date and venue, and share the finished video on WhatsApp and Instagram.";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: brand.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

/** Nyota keeps its light colours on a phone in dark mode. "cover" makes the space at the bottom edge of a phone known to the styles. */
export const viewport: Viewport = { themeColor: "#fffdfb", colorScheme: "only light", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The header has to know the page it is on. With the boundary out here, every known page is sent complete, with its own
    // header. Closer to the header, larger pages would arrive with a neutral one that is replaced a moment later.
    <Suspense fallback={null}>
      <html lang="en-IN" className={`${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
        <body>
          {/* Before anything is drawn: the hero's opening was already shown on this visit (see HeroLife.tsx) */}
          <script dangerouslySetInnerHTML={{ __html: 'try{if(sessionStorage.getItem("nyota-hero"))document.documentElement.dataset.seen=""}catch{}' }} />
          <SiteHeader />
          {children}
          <Forget />
        </body>
      </html>
    </Suspense>
  );
}
