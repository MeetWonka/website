import { PageLayout } from "@/components/layout/page-layout";

export default function MainLightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageLayout headerVariant="inline-light" locale="en">
      {children}
    </PageLayout>
  );
}
