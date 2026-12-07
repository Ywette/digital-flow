import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "./globals.css";

const body = Inter({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: `${site.name} — Web development & digital marketing`,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable}`}>
      <head>
        <link rel="preconnect" href="https://db.onlinewebfonts.com" crossOrigin="" />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
