import type { Metadata } from "next";
import { PartnersPage } from "@/components/pages/partners/partners-page";
import type { Locale } from "@/i18n/config";
import { getPartnersCopy } from "@/views/copy/partners";
import { buildCommercialMetadata } from "@/lib/seo";

export function partnersMetadata(locale: Locale): Metadata {
  const { seo } = getPartnersCopy(locale);
  return buildCommercialMetadata(
    { metaTitle: seo.title, metaDescription: seo.description, ogImage: null },
    "partners",
    locale,
    seo.title,
  );
}

export function PartnersView({ locale }: { locale: Locale }) {
  return <PartnersPage locale={locale} />;
}