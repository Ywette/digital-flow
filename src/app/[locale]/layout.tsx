import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { DEFAULT_LOCALE, LOCALES, dictionaries, isLocale } from "@/i18n/dictionaries";
import { DEFAULT_THEME, THEME_BOOT_SCRIPT } from "@/lib/theme";
import { getSiteOrigin } from "@/lib/site-origin";
import { INTRO_BOOT_SCRIPT } from "@/components/landing/intro/bootstrap";
import "../globals.css";

const body = Inter({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-mono" });

type LocaleParams = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { tagline, metaDescription } = dictionaries[locale];
  const metadataBase = await getSiteOrigin();
  return {
    title: `${site.name} — ${tagline}`,
    description: metaDescription,
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    ...(metadataBase && {
      metadataBase,
      alternates: {
        canonical: `/${locale}`,
        languages: {
          ...Object.fromEntries(LOCALES.map((language) => [language, `/${language}`])),
          "x-default": `/${DEFAULT_LOCALE}`,
        },
      },
    }),
  };
}

export default async function RootLayout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;
  const language = isLocale(locale) ? locale : DEFAULT_LOCALE;
  return (
    <html lang={language} className={`${body.variable} ${mono.variable}`} data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        <link rel="preconnect" href="https://db.onlinewebfonts.com" crossOrigin="" />
        <link rel="preload" href="/fonts/df-capital-f.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <LocaleProvider locale={language}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
