"use client";

import { CalendarGrid } from "@/components/calendar/CalendarGrid";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAppData } from "@/context/AppDataContext";
import { useLanguage } from "@/hooks/useLanguage";

export default function CalendarPage() {
  const { t } = useLanguage();
  const { bookings } = useAppData();

  return (
    <AppShell>
      <PageHeader title={t("calendarTitle")} subtitle={t("calendarSubtitle")} />
      <CalendarGrid bookings={bookings} />
    </AppShell>
  );
}
