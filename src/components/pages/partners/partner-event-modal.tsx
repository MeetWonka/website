"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  PartnerIconCalendar,
  PartnerIconClock,
  PartnerIconDrinks,
  PartnerIconLanguage,
  PartnerIconLocation,
  PartnerIconTrain,
} from "@/components/pages/partners/partner-line-icons";
import { Button } from "@/components/ui/button";
import { Surface } from "@/components/ui/surface";
import { headingClass, radius } from "@/lib/design-tokens";
import {
  trackWebsiteEvent,
  WEBSITE_EVENTS,
  type PartnerEventRegisterPlacement,
} from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { PartnersCopy } from "@/views/copy/partners";
import { PARTNER_EVENT_FORM_URL } from "@/views/copy/partners";

type ModalCopy = PartnersCopy["partnerEventModal"];
type BannerCopy = PartnersCopy["partnerEvent"];

const DETAIL_ICONS: Record<
  ModalCopy["details"][number]["id"],
  React.ComponentType<{ className?: string }>
> = {
  date: PartnerIconCalendar,
  time: PartnerIconClock,
  location: PartnerIconLocation,
  "getting-there": PartnerIconTrain,
  language: PartnerIconLanguage,
  food: PartnerIconDrinks,
};

const NATURE_HEADER_IMAGE = "/images/hero-bg.avif";
const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

function useFocusTrap(
  containerRef: React.RefObject<HTMLElement | null>,
  active: boolean,
) {
  useEffect(() => {
    if (!active || !containerRef.current) return;

    const container = containerRef.current;
    const selector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusable = () =>
      Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );

    const initial = focusable();
    initial[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const elements = focusable();
      if (elements.length === 0) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    container.addEventListener("keydown", onKeyDown);
    return () => container.removeEventListener("keydown", onKeyDown);
  }, [active, containerRef]);
}

interface PartnerEventModalProps {
  open: boolean;
  onClose: () => void;
  placement: PartnerEventRegisterPlacement;
  bannerCopy: BannerCopy;
  modalCopy: ModalCopy;
  onOpenFullModal: () => void;
}

export function PartnerEventModal({
  open,
  onClose,
  placement,
  bannerCopy,
  modalCopy,
  onOpenFullModal,
}: PartnerEventModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && placement === "timed" ? (
        <PartnerEventTimedCard
          key="partner-event-timed"
          bannerCopy={bannerCopy}
          modalCopy={modalCopy}
          onClose={onClose}
          onOpenFullModal={onOpenFullModal}
        />
      ) : open && placement !== "timed" ? (
        <PartnerEventFullModal
          key="partner-event-full"
          placement={placement}
          modalCopy={modalCopy}
          onClose={onClose}
        />
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function PartnerEventTimedCard({
  bannerCopy,
  modalCopy,
  onClose,
  onOpenFullModal,
}: {
  bannerCopy: BannerCopy;
  modalCopy: ModalCopy;
  onClose: () => void;
  onOpenFullModal: () => void;
}) {
  const titleId = useId();
  const reduceMotion = useReducedMotion();

  const panelMotion = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: { duration: 0.2 } },
      }
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 12, transition: { duration: 0.2 } },
      };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleRegister = () => {
    trackWebsiteEvent(WEBSITE_EVENTS.PARTNER_EVENT_REGISTER_CLICK, {
      placement: "timed",
    });
    if (PARTNER_EVENT_FORM_URL) {
      window.open(PARTNER_EVENT_FORM_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.aside
      aria-labelledby={titleId}
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[88] mx-auto max-w-lg md:inset-x-auto md:right-6 md:bottom-6 md:max-w-sm"
      {...panelMotion}
      transition={{ duration: 0.35, ease: MODAL_EASE }}
    >
        <Surface
          variant="card"
          className="bg-background border-border pointer-events-auto border p-5 shadow-[0_4px_24px_rgba(0,0,0,0.12),_0_1px_1px_rgba(0,0,0,0.06)]"
        >
          <div className="flex gap-3">
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className={cn(headingClass.card, "text-text")}>
                {bannerCopy.title}
              </h2>
              <p className="type-paragraph-m text-text/62 mt-2">
                {bannerCopy.text}
              </p>
              <p className="type-paragraph-s text-text/45 mt-1">
                {modalCopy.dateLine}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-text/45 hover:bg-mid-gray hover:text-text inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors"
              aria-label={modalCopy.closeAriaLabel}
            >
              <span aria-hidden className="text-xl leading-none">
                ×
              </span>
            </button>
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              type="button"
              variant="primary"
              className="w-fit shrink-0"
              onClick={handleRegister}
            >
              {bannerCopy.button}
            </Button>
            <Button
              type="button"
              variant="underline"
              className="w-fit"
              onClick={onOpenFullModal}
            >
              {modalCopy.seeDetailsLabel}
            </Button>
          </div>
        </Surface>
    </motion.aside>
  );
}

function PartnerEventFullModal({
  placement,
  modalCopy: copy,
  onClose,
}: {
  placement: Exclude<PartnerEventRegisterPlacement, "timed">;
  modalCopy: ModalCopy;
  onClose: () => void;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useFocusTrap(dialogRef, true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [handleClose]);

  const handleRegister = () => {
    trackWebsiteEvent(WEBSITE_EVENTS.PARTNER_EVENT_REGISTER_CLICK, {
      placement,
    });
    if (PARTNER_EVENT_FORM_URL) {
      window.open(PARTNER_EVENT_FORM_URL, "_blank", "noopener,noreferrer");
    }
  };

  const panelMotion = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: { duration: 0.2 } },
      }
    : {
        initial: { opacity: 0, y: 28 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 20, transition: { duration: 0.25 } },
      };

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end justify-center md:items-center md:px-4 md:py-10"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: MODAL_EASE }}
    >
        <motion.button
          type="button"
          aria-label={copy.closeAriaLabel}
          className="absolute inset-0 bg-black/60"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: MODAL_EASE }}
        />
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={cn(
            radius.sm,
            "bg-background relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.12),_0_1px_1px_rgba(0,0,0,0.06)]",
            "rounded-t-sm md:max-h-[min(90vh,calc(100%-5rem))] md:max-w-[40rem] md:rounded-sm",
          )}
          {...panelMotion}
          transition={{ duration: 0.45, ease: MODAL_EASE }}
        >
          <div className="relative isolate shrink-0 overflow-hidden px-6 py-8 pr-14 md:px-8 md:py-9">
            <Image
              src={NATURE_HEADER_IMAGE}
              alt=""
              fill
              className="pointer-events-none object-cover"
              sizes="640px"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-black/40"
              aria-hidden
            />
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                handleClose();
              }}
              className="absolute top-4 right-4 z-20 inline-flex size-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white md:top-5 md:right-5"
              aria-label={copy.closeAriaLabel}
            >
              <span aria-hidden className="text-xl leading-none">
                ×
              </span>
            </button>
            <PartnerEventModalHeader titleId={titleId} copy={copy} />
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-8 md:px-8">
              <p className="type-body text-text">{copy.description}</p>

              <div className="border-border mt-8 border-t pt-8">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
                  {copy.details.map((detail) => {
                    const Icon = DETAIL_ICONS[detail.id];
                    return (
                      <div key={detail.id} className="flex min-w-0 gap-3">
                        <Icon className="text-text/40 mt-0.5 size-6 shrink-0" />
                        <div className="min-w-0">
                          <dt className="type-paragraph-s text-text/50">
                            {detail.label}
                          </dt>
                          <dd className="type-paragraph-m text-text mt-1">
                            {detail.value}
                          </dd>
                          {"showMapsLink" in detail &&
                          detail.showMapsLink === true ? (
                            <dd className="mt-2">
                              <Link
                                href={copy.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="type-paragraph-m text-text/80 hover:text-text underline underline-offset-4 transition-colors"
                              >
                                {copy.mapsLabel}
                              </Link>
                            </dd>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="border-border bg-background sticky bottom-0 border-t px-6 py-5 md:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Button
                  type="button"
                  variant="primary"
                  className="w-fit shrink-0"
                  onClick={handleRegister}
                >
                  {copy.registerButton}
                </Button>
                <p className="type-paragraph-s text-text/55 max-w-md">
                  {copy.deadlineNote}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
    </motion.div>
  );
}

function PartnerEventModalHeader({
  titleId,
  copy,
}: {
  titleId: string;
  copy: ModalCopy;
}) {
  return (
    <div className="relative z-10 text-left">
      <h2 id={titleId} className={cn(headingClass.subsection, "text-white")}>
        {copy.title}
      </h2>
      <p className="type-paragraph-m mt-2 text-white/88">{copy.dateLine}</p>
    </div>
  );
}
