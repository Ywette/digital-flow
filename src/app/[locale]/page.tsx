import LandingPage from "@/components/landing/LandingPage";
import { isLocale } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LandingPage />;
}
