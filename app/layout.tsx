import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { brand } from "@/content/brand";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"] });

const title = "Nyota | Video invitations for weddings and celebrations";
const description =
  "Choose a template, add your names, date and venue, and share your video invitation on WhatsApp and Instagram. In English, Hindi and Marathi.";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: brand.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${newsreader.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
