import type { Metadata } from "next";
import { ReactNode } from "react";
import { Anton, JetBrains_Mono, Space_Grotesk, Inter } from "next/font/google";

import { QueryProvider } from "@/components/providers/query-provider";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-header-google",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-google",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-google",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-google",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grihabandhu.com — From Empty Land to Happy Home",
  description: "One platform. Every step. Architects, engineers, contractors, materials, finance — all managed for you with 24×7 live camera transparency.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
