import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { TRANSLATED_LOCALES } from "@/i18n/routes";
import { PartnersView, partnersMetadata } from "@/views/partners";

export const dynamic = "force-static";
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return partnersMetadata(locale as Locale);
}

export default async function LocalizedPartnersPage({ params }: PageProps) {
  const { locale } = await params;
  return <PartnersView locale={locale as Locale} />;
}