import "./globals.css";
import { Fraunces, Inter } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: "Joet's Guest House, Bogmalo Beach, Goa",
  description: "Beachfront suites, bar and restaurant at Bogmalo Beach, Goa. Sample design preview.",
};

export const viewport = { themeColor: "#0b2a33" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
