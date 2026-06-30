import type { Metadata } from "next";
import { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";

import { QueryProvider } from "@/components/providers/query-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grihabandhu.com — From Empty Land to Happy Home",
  description: "One platform. Every step. Architects, engineers, contractors, materials, finance — all managed for you with 24×7 live camera transparency.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
