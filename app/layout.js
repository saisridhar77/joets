import "./globals.css";
import { Gloock, Newsreader, Caveat } from "next/font/google";

const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], adjustFontFallback: false, variable: "--font-body", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata = {
  title: "Joet's Guest House, Bar & Restaurant, Bogmalo Beach, Goa",
  description: "Beach Front Guest House, bar and restaurant at Bogmalo Beach, Goa. Sample design preview.",
};
export const viewport = { themeColor: "#0f4c4a" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
