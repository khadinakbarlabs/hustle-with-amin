import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./v4/v4.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Hustle with Amin — Sell digital products on Etsy from Pakistan ($39.9 system)",
  description:
    "8-module beginner system teaching Pakistanis how to launch a profitable Etsy shop selling digital products in USD. By @HustlewithAmin (925+ subs, 50 free videos). $39.9 one-time + WhatsApp mentorship.",
  metadataBase: new URL("https://hustlewithamin.com"),
  openGraph: {
    title: "Hustle with Amin — Etsy Digital Products System for Pakistanis",
    description:
      "How I made $800 in 15 days selling digital products on Etsy — and the exact $39.9 step-by-step system I teach to beginners.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
