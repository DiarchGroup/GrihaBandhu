import type { Metadata } from "next";
import { ReactNode } from "react";
import { QueryProvider } from "@/components/providers/query-provider";
import "./globals.css";

// Define mock variables locally to bypass next/font/google internet requests in offline sandbox
const anton = { variable: "--font-header-google" };
const jetbrainsMono = { variable: "--font-mono-google" };
const spaceGrotesk = { variable: "--font-space-google" };
const inter = { variable: "--font-inter-google" };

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
