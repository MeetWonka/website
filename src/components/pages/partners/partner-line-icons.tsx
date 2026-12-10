import { cn } from "@/lib/utils";

function LineIcon({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-6 shrink-0 text-text", className)}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function PartnerIconProduct({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 13h5" />
    </LineIcon>
  );
}

export function PartnerIconLicence({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M7 5h10v14H7z" />
      <path d="M9 9h6M9 13h4" />
    </LineIcon>
  );
}

export function PartnerIconCommission({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M5 19V9l7-4 7 4v10" />
      <path d="M9 14h6" />
    </LineIcon>
  );
}

export function PartnerIconTraining({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M4 8l8-4 8 4-8 4-8-4z" />
      <path d="M6 10v5c0 1 3 3 6 3s6-2 6-3v-5" />
    </LineIcon>
  );
}

export function PartnerIconShield({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M12 3 5 6v6c0 5 3 8 7 9 4-1 7-4 7-9V6l-7-3z" />
      <path d="M9 12l2 2 4-4" />
    </LineIcon>
  );
}

export function PartnerIconControl({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4" />
    </LineIcon>
  );
}

export function PartnerIconAgents({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M8 9a4 4 0 1 1 8 0v1H8V9z" />
      <rect x="6" y="10" width="12" height="10" rx="2" />
      <path d="M10 15h4" />
    </LineIcon>
  );
}

export function PartnerIconPortal({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16" />
    </LineIcon>
  );
}

export function PartnerIconHandshake({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M8 12 5 9l2-2 5 5 5-5 2 2-3 3" />
      <path d="M7 17H4v-3M20 17h-3v-3" />
    </LineIcon>
  );
}

export function PartnerIconListing({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M6 4h12v16H6z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </LineIcon>
  );
}

export function PartnerIconCalendar({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </LineIcon>
  );
}

export function PartnerIconClock({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </LineIcon>
  );
}

export function PartnerIconLocation({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2" />
    </LineIcon>
  );
}

export function PartnerIconTrain({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <rect x="5" y="6" width="14" height="10" rx="2" />
      <path d="M5 11h14M8 16h2M14 16h2M9 6V4M15 6V4" />
    </LineIcon>
  );
}

export function PartnerIconLanguage({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4c2.5 2.8 4 5.8 4 8s-1.5 5.2-4 8M12 4c-2.5 2.8-4 5.8-4 8s1.5 5.2 4 8" />
    </LineIcon>
  );
}

export function PartnerIconDrinks({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M8 4h8l-2 7a3 3 0 0 1 -6 0L8 4z" />
      <path d="M12 11v7" />
      <path d="M9 21h6" />
    </LineIcon>
  );
}