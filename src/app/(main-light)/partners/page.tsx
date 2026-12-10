import type { Metadata } from "next";
import { PartnersView, partnersMetadata } from "@/views/partners";

export const dynamic = "force-static";

export function generateMetadata(): Metadata {
  return partnersMetadata("en");
}

export default function PartnersPageRoute() {
  return <PartnersView locale="en" />;
}