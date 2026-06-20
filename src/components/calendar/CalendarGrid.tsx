"use client";

import { useMemo, useState } from "react";
import { CalendarDay } from "@/components/calendar/CalendarDay";
import { useLanguage } from "@/hooks/useLanguage";
import type { Booking } from "@/types";

interface CalendarGridProps {
  bookings: Booking[];
}

const WEEKDAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

const weekdayLabels: Record<string, { en: string; ar: string }> = {
  sun: { en: "Sun", ar: "أحد" },
  mon: { en: "Mon", ar: "إثن" },
  tue: { en: "Tue", ar: "ثلا" },
  wed: { en: "Wed", ar: "أرب" },
  thu: { en: "Thu", ar: "خمي" },
  fri: { en: "Fri", ar: "جمع" },
  sat: { en: "Sat", ar: "سبت" },
};

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function CalendarGrid({ bookings }: CalendarGridProps) {
  const { language, t } = useLanguage();
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const bookingsByDate = useMemo(() => {
    const map = new Map<string, Booking[]>();
    bookings.forEach((booking) => {
      const list = map.get(booking.date) ?? [];
      list.push(booking);
      map.set(booking.date, list);
    });
    map.forEach((list) => list.sort((a, b) => a.time.localeCompare(b.time)));
    return map;
  }, [bookings]);

  const monthLabel = viewDate.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
    month: "long",
    year: "numeric",
  });

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells: {
      date: Date;
      dayNumber: number;
      isCurrentMonth: boolean;
    }[] = [];

    for (let i = startOffset - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      cells.push({
        date: new Date(year, month - 1, day),
        dayNumber: day,
        isCurrentMonth: false,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({
        date: new Date(year, month, day),
        dayNumber: day,
        isCurrentMonth: true,
      });
    }

    const remaining = 42 - cells.length;
    for (let day = 1; day <= remaining; day++) {
      cells.push({
        date: new Date(year, month + 1, day),
        dayNumber: day,
        isCurrentMonth: false,
      });
    }

    return cells;
  }, [viewDate]);

  const monthBookingsCount = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    return bookings.filter((b) => {
      const d = new Date(b.date + "T00:00:00");
      return d.getFullYear() === year && d.getMonth() === month;
    }).length;
  }, [bookings, viewDate]);

  function goToPrevMonth() {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  }

  function goToNextMonth() {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  }

  function goToToday() {
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
  }

  return (
    <div className="animate-fade-in-up rounded-2xl border border-border bg-bg-surface shadow-card">
      <div className="flex flex-col gap-4 border-b border-border px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-xl font-semibold capitalize text-text-primary sm:text-2xl">
            {monthLabel}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {t("bookingsCount", { count: monthBookingsCount })}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToToday}
            className="rounded-xl border border-border bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-secondary hover:text-accent"
          >
            {t("today")}
          </button>
          <button
            type="button"
            onClick={goToPrevMonth}
            aria-label={t("prevMonth")}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-text-secondary transition-colors hover:border-accent-secondary hover:text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rtl:rotate-180">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goToNextMonth}
            aria-label={t("nextMonth")}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-text-secondary transition-colors hover:border-accent-secondary hover:text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rtl:rotate-180">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px border-b border-border bg-border px-4 py-3 sm:px-6">
        {WEEKDAY_KEYS.map((key) => (
          <div
            key={key}
            className="text-center text-[10px] font-semibold uppercase tracking-wider text-text-secondary sm:text-xs"
          >
            {weekdayLabels[key][language]}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5 p-3 sm:gap-2 sm:p-4">
        {calendarDays.map((cell, index) => {
          const dateKey = toDateKey(cell.date);
          const dayBookings = bookingsByDate.get(dateKey) ?? [];
          return (
            <CalendarDay
              key={`${dateKey}-${index}`}
              date={cell.date}
              dayNumber={cell.dayNumber}
              isCurrentMonth={cell.isCurrentMonth}
              isToday={isSameDay(cell.date, today)}
              bookings={dayBookings}
            />
          );
        })}
      </div>
    </div>
  );
}
