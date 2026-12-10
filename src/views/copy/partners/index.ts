import type { Locale } from "@/i18n/config";
import { PARTNERS_COPY_EN } from "@/views/copy/partners/en";
import { PARTNERS_COPY_FR } from "@/views/copy/partners/fr";
import { PARTNERS_COPY_NL } from "@/views/copy/partners/nl";

export type PartnersCopy = typeof PARTNERS_COPY_EN;

const BY_LOCALE: Record<Locale, PartnersCopy> = {
  en: PARTNERS_COPY_EN,
  fr: PARTNERS_COPY_FR,
  nl: PARTNERS_COPY_NL,
};

/** Legacy copy field names before Partner Event rename (runtime guard only). */
type PartnersCopySource = PartnersCopy & {
  partnerNight?: PartnersCopy["partnerEvent"];
  partnerNightModal?: PartnersCopy["partnerEventModal"];
};

function withPartnerEventFields(raw: PartnersCopySource): PartnersCopy {
  const fallback = PARTNERS_COPY_EN as PartnersCopySource;
  return {
    ...raw,
    partnerEvent: raw.partnerEvent ?? raw.partnerNight ?? fallback.partnerEvent,
    partnerEventModal:
      raw.partnerEventModal ??
      raw.partnerNightModal ??
      fallback.partnerEventModal,
  };
}

export function getPartnersCopy(locale: Locale): PartnersCopy {
  return withPartnerEventFields(BY_LOCALE[locale] as PartnersCopySource);
}

export const PARTNER_EVENT_FORM_URL =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=tGoxC5TIu0qHSju9xicnP-YH6sqoFalFry_jngs4Pe1UMzQzQk1YRkczUFZDRUtZSTA3NkowVzdLSC4u";

export const PARTNER_MEETING_URL =
  "https://bookings.cloud.microsoft/book/WonkaAIPartnerProgram@meetwonka.com/s/24N-TUHNxEeerq1aehvMkg2?ismsaljsauthenabled";

/** @deprecated Use getPartnersCopy(locale) */
export const PARTNERS_COPY = PARTNERS_COPY_EN;