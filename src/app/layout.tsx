import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import { INTRO_BOOT_SCRIPT } from "@/components/landing/intro/bootstrap";
import "./globals.css";

const body = Inter({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: `${site.name} — Web Development, Digital Marketing & Workflow Automation`,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        <link rel="preconnect" href="https://db.onlinewebfonts.com" crossOrigin="" />
        <link rel="preload" href="/fonts/df-capital-f.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
