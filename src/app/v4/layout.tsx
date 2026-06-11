import type { Metadata } from "next";
import "./v4.css";

export const metadata: Metadata = {
  title: "Hustle with Amin — Sell digital products on Etsy from Pakistan",
  description:
    "8-week program teaching Pakistanis how to launch a profitable Etsy shop selling digital products. 190+ paid students. Taught by Amin from Lahore.",
};

export default function V4Layout({ children }: { children: React.ReactNode }) {
  return <div className="v4">{children}</div>;
}
