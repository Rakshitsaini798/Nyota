import { Tiro_Devanagari_Hindi, Tiro_Devanagari_Marathi } from "next/font/google";

// The Devanagari partners of Newsreader. Each one draws its letters the way its own readers write them.
export const hindi = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["devanagari"], variable: "--font-deva", preload: false });
export const marathi = Tiro_Devanagari_Marathi({ weight: "400", subsets: ["devanagari"], variable: "--font-deva", preload: false });
