import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pagani Zonda R | The Ultimate Track Machine",
  description:
    "Experience the Pagani Zonda R - a masterpiece of Italian engineering. 750HP V12 engine, carbon fiber monocoque, and unparalleled performance.",
  keywords: [
    "Pagani",
    "Zonda R",
    "Supercar",
    "Hypercar",
    "Italian Luxury",
    "V12",
    "Carbon Fiber",
  ],
  authors: [{ name: "Pagani Automobili" }],
  openGraph: {
    title: "Pagani Zonda R | The Ultimate Track Machine",
    description: "Experience the pinnacle of automotive excellence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} font-body antialiased`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
