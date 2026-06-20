"use client";

import { BookingForm } from "@/components/forms/BookingForm";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/hooks/useLanguage";

export default function NewBookingPage() {
  const { t } = useLanguage();

  return (
    <AppShell>
      <PageHeader title={t("newBookingTitle")} subtitle={t("newBookingSubtitle")} />
      <BookingForm />
    </AppShell>
  );
}
