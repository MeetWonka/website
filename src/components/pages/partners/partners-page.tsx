"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PartnerEventModal } from "@/components/pages/partners/partner-event-modal";
import {
  PartnerIconListing,
  PartnerIconPortal,
  PartnerIconTraining,
} from "@/components/pages/partners/partner-line-icons";
import { FaqSection } from "@/components/sections/faq-section";
import { useCookieConsent } from "@/components/cookie-consent/cookie-consent-provider";
import { TourVideoPlayButton } from "@/components/sections/hero-video-poster";
import { Button, ButtonLink } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { Surface } from "@/components/ui/surface";
import type { Locale } from "@/i18n/config";
import { localizeHref } from "@/i18n/routes";
import { useT } from "@/i18n/use-t";
import { headingClass, radius } from "@/lib/design-tokens";
import { meetingTrackProps } from "@/lib/meeting-track";
import { cn } from "@/lib/utils";
import { HOME_V2_WORKSPACE_TOUR } from "@/views/copy/home-v2";
import type { PartnerEventRegisterPlacement } from "@/lib/analytics";
import type { PartnersCopy } from "@/views/copy/partners";
import { PARTNER_MEETING_URL, getPartnersCopy } from "@/views/copy/partners";

const partnerMeetingLinkProps = {
  href: PARTNER_MEETING_URL,
  target: "_blank" as const,
  rel: "noopener noreferrer",
  ...meetingTrackProps("partner-program"),
};

const PARTNER_EVENT_HASH = "#partner-event";
/** @deprecated Old deeplinks; treated like #partner-event */
const PARTNER_EVENT_LEGACY_HASH = "#partner-night";

const PARTNER_EVENT_OPEN_HASHES = new Set([
  PARTNER_EVENT_HASH,
  PARTNER_EVENT_LEGACY_HASH,
]);
const PARTNER_EVENT_AUTO_DELAY_MS = 5000;
const PARTNER_EVENT_TIMED_SESSION_KEY = "wonka:partner-event-timed-dismissed";

function isPartnerEventOpenHash(hash: string): boolean {
  return PARTNER_EVENT_OPEN_HASHES.has(hash);
}

function isPartnerEventTimedSuppressedInSession(): boolean {
  try {
    return sessionStorage.getItem(PARTNER_EVENT_TIMED_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function suppressPartnerEventTimedForSession(): void {
  try {
    sessionStorage.setItem(PARTNER_EVENT_TIMED_SESSION_KEY, "1");
  } catch {
    // sessionStorage unavailable
  }
}

const PartnerEventContext = createContext<{
  openPartnerEvent: (placement: PartnerEventRegisterPlacement) => void;
} | null>(null);

const SECTION_PAD = "py-16 md:py-20";
const BENTO_CARD = "bg-mid-gray";
const CARD_BODY = "type-paragraph-m text-text/62";
const MUTED_LINK =
  "type-paragraph-m mt-6 inline-flex items-center gap-1 text-text/80 underline underline-offset-4 transition-colors hover:text-text";

function usePartnerEventContext() {
  const ctx = useContext(PartnerEventContext);
  if (!ctx) throw new Error("PartnerEventContext missing");
  return ctx;
}

const SMALL_CARD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  portal: PartnerIconPortal,
  listing: PartnerIconListing,
};

function PartnerBand({
  tone,
  children,
  className,
}: {
  tone: "white" | "muted";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn(tone === "muted" ? "bg-mid-gray" : "bg-background", className)}>
      {children}
    </section>
  );
}

function NaturePanel({
  imageSrc,
  className,
  children,
  overlay = "flat",
}: {
  imageSrc: string;
  className?: string;
  children: React.ReactNode;
  overlay?: "flat" | "gradient";
}) {
  return (
    <Surface
      variant="panel"
      className={cn(
        "relative isolate min-h-[12rem] overflow-hidden text-white",
        className,
      )}
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        className="pointer-events-none object-cover"
        sizes="(min-width: 84rem) 84rem, 100vw"
      />
      <div
        className={cn(
          "absolute inset-0",
          overlay === "gradient"
            ? "bg-gradient-to-r from-black/55 via-black/38 to-black/52"
            : "bg-black/40",
        )}
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </Surface>
  );
}

function BentoCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Surface variant="card" className={cn(BENTO_CARD, "p-6 md:p-8", className)}>
      {children}
    </Surface>
  );
}

function PartnersPageContent({
  copy,
  locale,
}: {
  copy: PartnersCopy;
  locale: Locale;
}) {
  const t = useT();
  const { openPartnerEvent } = usePartnerEventContext();

  const faqData = useMemo(
    () => ({
      header: { eyebrow: null, heading: copy.faq.heading, body: null },
      items: copy.faq.items,
    }),
    [copy.faq.heading, copy.faq.items],
  );

  return (
    <main className="bg-background text-text">
      <Section containerClassName={cn("pb-14 pt-32 md:pb-20 md:pt-40")}>
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <h1 className={cn(headingClass.hero, "mx-auto max-w-[22ch] text-balance")}>
            {copy.hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl type-body text-text/65">{copy.hero.subtitle}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink variant="primary" {...partnerMeetingLinkProps}>
              {copy.hero.primaryCta}
            </ButtonLink>
            <Button
              type="button"
              variant="secondary"
              className="h-[2.6875rem] px-[1.125rem] type-paragraph-m-bold text-text/80"
              onClick={() => openPartnerEvent("hero")}
            >
              {copy.hero.secondaryCta}
            </Button>
          </div>
        </ScrollReveal>
      </Section>

      <Section className={cn(SECTION_PAD, "pt-8 md:pt-10")}>
        <ScrollReveal>
          <div className="grid gap-10 md:grid-cols-[11rem_1fr] md:gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="md:sticky md:top-24 md:self-start lg:col-span-4">
              <h2 className={cn(headingClass.section, "text-balance text-text")}>
                {copy.whyPartner.heading}
              </h2>
            </div>
            <div className="lg:col-span-8">
              {copy.whyPartner.rows.map((row) => (
                <article
                  key={row.number}
                  className="flex flex-col gap-3 border-t border-border py-8 md:py-10"
                >
                  <span className="type-paragraph-s text-text/40">{row.number}</span>
                  <h3 className={headingClass.card}>{row.title}</h3>
                  <p className="type-paragraph-m text-text/70">{row.body}</p>
                  {row.number === "01" ? (
                    <div className="mt-2">
                      <TourVideoPlayButton
                        youtubeId={HOME_V2_WORKSPACE_TOUR.youtubeId}
                        label={copy.whyPartner.tourButton}
                        playLabel={t("common.playVideo")}
                        closeLabel={t("common.closeVideo")}
                        tone="dark"
                      />
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Section>

      <PartnerBand tone="muted">
        <Section className={SECTION_PAD}>
          <ScrollReveal>
            <SectionHeader align="center" heading={copy.whoCan.heading} />
            <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
              <Surface variant="card" className="bg-background p-8 md:p-10">
                <Image
                  src="/images/home/logos/odoo.svg"
                  alt="Odoo"
                  width={88}
                  height={32}
                  className="h-8 w-auto opacity-90"
                />
                <h3 className={cn(headingClass.card, "mt-8")}>{copy.whoCan.odoo.title}</h3>
                <p className="type-paragraph-m mt-4 text-text/62">{copy.whoCan.odoo.body}</p>
              </Surface>

              <Surface variant="card" className="bg-background p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  {[
                    { src: "/images/home/logos/sharepoint.svg", alt: "SharePoint" },
                    { src: "/images/home/logos/teams.svg", alt: "Teams" },
                    { src: "/images/home/logos/outlook.svg", alt: "Outlook" },
                    { src: "/images/home/logos/salesforce.svg", alt: "Salesforce" },
                  ].map((logo) => (
                    <Image
                      key={logo.alt}
                      src={logo.src}
                      alt={logo.alt}
                      width={26}
                      height={26}
                      className="size-[1.625rem] object-contain opacity-80"
                    />
                  ))}
                  <span className="type-paragraph-s text-text/55">
                    {copy.whoCan.it.moreLabel}
                  </span>
                </div>
                <h3 className={cn(headingClass.card, "mt-8")}>{copy.whoCan.it.title}</h3>
                <p className="type-paragraph-m mt-4 text-text/62">{copy.whoCan.it.body}</p>
                <Link
                  href={localizeHref(copy.whoCan.it.href, locale)}
                  className={MUTED_LINK}
                >
                  {copy.whoCan.it.linkLabel} →
                </Link>
              </Surface>
            </div>

            <Surface
              variant="card"
              className="mt-5 bg-background p-8 md:mt-6 md:p-10"
            >
              <h3 className={cn(headingClass.card, "text-center")}>
                {copy.whoCan.currentPartners.heading}
              </h3>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-10 md:gap-16">
                {copy.whoCan.currentPartners.logos.map((logo) => {
                  const image = (
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      className="h-10 w-auto max-w-[11rem] object-contain object-center md:h-12 md:max-w-[13rem]"
                    />
                  );
                  return (
                    <li key={logo.name}>
                      {"href" in logo && logo.href ? (
                        <a
                          href={logo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-xs transition-opacity hover:opacity-80"
                        >
                          {image}
                        </a>
                      ) : (
                        image
                      )}
                    </li>
                  );
                })}
              </ul>
            </Surface>
          </ScrollReveal>
        </Section>
      </PartnerBand>

      <Section className={cn(SECTION_PAD, "pt-10 md:pt-12")}>
        <ScrollReveal>
          <div id="partner-event">
            <NaturePanel
              imageSrc="/images/how-to-start/how-to-start-bg.avif"
              overlay="gradient"
              className="p-8 md:p-10 lg:p-12"
            >
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-14 lg:gap-20">
                <div className="flex max-w-3xl flex-col gap-4">
                  <h2 className={cn(headingClass.subsection, "text-white")}>
                    {copy.partnerEvent.title}
                  </h2>
                  <p className="type-body text-white/92">{copy.partnerEvent.text}</p>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  className="w-fit shrink-0 self-start md:self-center"
                  onClick={() => openPartnerEvent("banner")}
                >
                  {copy.partnerEvent.button}
                </Button>
              </div>
            </NaturePanel>
          </div>
        </ScrollReveal>
      </Section>

      <Section className={cn(SECTION_PAD, "pt-12 md:pt-14")}>
        <ScrollReveal>
          <SectionHeader align="center" heading={copy.whatYouGet.heading} />
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-stretch">
            {copy.whatYouGet.cards.map((card) => {
              if (card.variant === "large-visual") {
                return (
                  <BentoCard
                    key={card.id}
                    className="flex h-full min-h-0 flex-col gap-3"
                  >
                    <PartnerIconTraining className="text-text/40" />
                    <h3 className={headingClass.card}>{card.title}</h3>
                    <p className={CARD_BODY}>{card.body}</p>
                  </BentoCard>
                );
              }
              if (card.variant === "large-stat") {
                return (
                  <BentoCard
                    key={card.id}
                    className={cn(
                      "flex h-full min-h-0 flex-col justify-between gap-6",
                      "wide" in card && card.wide && "md:col-span-2",
                    )}
                  >
                    <p className={cn(headingClass.section, "text-text text-balance")}>
                      {card.stat}
                    </p>
                    <div>
                      <h3 className={headingClass.card}>{card.title}</h3>
                      <p className={cn(CARD_BODY, "mt-3")}>{card.body}</p>
                    </div>
                  </BentoCard>
                );
              }
              const Icon = SMALL_CARD_ICONS[card.id] ?? PartnerIconPortal;
              return (
                <BentoCard
                  key={card.id}
                  className="flex h-full min-h-0 flex-col gap-3"
                >
                  <Icon className="text-text/40" />
                  <h3 className={headingClass.card}>{card.title}</h3>
                  <p className={CARD_BODY}>{card.body}</p>
                </BentoCard>
              );
            })}
          </div>
        </ScrollReveal>
      </Section>

      <Section wide className="py-14 md:py-18">
        <ScrollReveal>
          <NaturePanel
            imageSrc="/images/CTA/cta-bg.avif"
            className="p-8 md:p-12"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-14 lg:gap-20">
              <div className="max-w-2xl text-left">
                <h2 className={cn(headingClass.section, "text-white")}>{copy.founding.heading}</h2>
                <p className="type-body mt-4 text-white/88">{copy.founding.body}</p>
              </div>
              <ButtonLink
                variant="primary"
                className="w-fit shrink-0 self-start md:self-center"
                {...partnerMeetingLinkProps}
              >
                {copy.founding.button}
              </ButtonLink>
            </div>
          </NaturePanel>
        </ScrollReveal>
      </Section>

      <Section className={SECTION_PAD}>
        <ScrollReveal>
          <SectionHeader align="center" heading={copy.howItWorks.heading} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
            {copy.howItWorks.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 lg:flex-col lg:gap-3">
                <span
                  className={cn(
                    radius.full,
                    "flex size-8 shrink-0 items-center justify-center bg-mid-gray type-paragraph-s text-text/55",
                  )}
                >
                  {index + 1}
                </span>
                <div>
                  <p className={cn(headingClass.card, "text-text")}>{step.title}</p>
                  <p className="type-paragraph-m mt-1 text-text/58">{step.body}</p>
                  {index === 0 ? (
                    <ButtonLink
                      variant="primary"
                      className="mt-4 w-fit"
                      {...partnerMeetingLinkProps}
                    >
                      {copy.howItWorks.bookMeetingLabel}
                    </ButtonLink>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </Section>

      <FaqSection data={faqData} scrollReveal bordered variant="default" className="pt-4" />
    </main>
  );
}

export function PartnersPage({ locale }: { locale: Locale }) {
  const copy = getPartnersCopy(locale);
  const { isCookieOverlayOpen } = useCookieConsent();
  const [partnerEventOpen, setPartnerEventOpen] = useState(false);
  const [partnerEventPlacement, setPartnerEventPlacement] =
    useState<PartnerEventRegisterPlacement>("hero");
  const suppressTimedPartnerEventRef = useRef(false);
  const openedFromHashRef = useRef(false);

  const openPartnerEventFullModal = useCallback(() => {
    suppressTimedPartnerEventRef.current = true;
    suppressPartnerEventTimedForSession();
    openedFromHashRef.current = false;
    setPartnerEventPlacement("banner");
    setPartnerEventOpen(true);
  }, []);

  const openPartnerEvent = useCallback((placement: PartnerEventRegisterPlacement) => {
    if (placement !== "timed") {
      suppressTimedPartnerEventRef.current = true;
      suppressPartnerEventTimedForSession();
    }
    openedFromHashRef.current = false;
    setPartnerEventPlacement(placement);
    setPartnerEventOpen(true);
  }, []);

  const syncPartnerEventFromHash = useCallback(() => {
    if (!isPartnerEventOpenHash(window.location.hash)) {
      if (openedFromHashRef.current) {
        openedFromHashRef.current = false;
        setPartnerEventOpen(false);
      }
      return;
    }

    if (window.location.hash === PARTNER_EVENT_LEGACY_HASH) {
      const path =
        window.location.pathname +
        window.location.search +
        PARTNER_EVENT_HASH;
      window.history.replaceState(null, "", path);
    }

    openedFromHashRef.current = true;
    suppressTimedPartnerEventRef.current = true;
    suppressPartnerEventTimedForSession();
    setPartnerEventPlacement("hero");
    setPartnerEventOpen(true);
  }, []);

  const closePartnerEvent = useCallback(() => {
    openedFromHashRef.current = false;
    suppressTimedPartnerEventRef.current = true;
    suppressPartnerEventTimedForSession();
    if (isPartnerEventOpenHash(window.location.hash)) {
      const path = window.location.pathname + window.location.search;
      window.history.replaceState(null, "", path);
    }
    setPartnerEventOpen(false);
  }, []);

  useEffect(() => {
    syncPartnerEventFromHash();
    window.addEventListener("hashchange", syncPartnerEventFromHash);
    return () => window.removeEventListener("hashchange", syncPartnerEventFromHash);
  }, [syncPartnerEventFromHash]);

  useEffect(() => {
    if (isCookieOverlayOpen) return;
    if (isPartnerEventTimedSuppressedInSession()) return;
    if (isPartnerEventOpenHash(window.location.hash)) return;

    const timeoutId = window.setTimeout(() => {
      if (isCookieOverlayOpen) return;
      if (isPartnerEventTimedSuppressedInSession()) return;
      if (isPartnerEventOpenHash(window.location.hash)) return;
      if (suppressTimedPartnerEventRef.current) return;
      openPartnerEvent("timed");
    }, PARTNER_EVENT_AUTO_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [isCookieOverlayOpen, openPartnerEvent]);

  const value = useMemo(() => ({ openPartnerEvent }), [openPartnerEvent]);

  return (
    <PartnerEventContext.Provider value={value}>
      <PartnersPageContent copy={copy} locale={locale} />
      <PartnerEventModal
        open={partnerEventOpen}
        onClose={closePartnerEvent}
        placement={partnerEventPlacement}
        bannerCopy={copy.partnerEvent}
        modalCopy={copy.partnerEventModal}
        onOpenFullModal={openPartnerEventFullModal}
      />
    </PartnerEventContext.Provider>
  );
}