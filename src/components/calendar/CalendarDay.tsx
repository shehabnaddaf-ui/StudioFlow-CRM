"use client";

import { BookingCard } from "@/components/calendar/BookingCard";
import { useLanguage } from "@/hooks/useLanguage";
import type { Booking } from "@/types";

interface CalendarDayProps {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  bookings: Booking[];
  onSelect?: (date: Date) => void;
}

const MAX_VISIBLE = 2;

export function CalendarDay({
  date,
  dayNumber,
  isCurrentMonth,
  isToday,
  bookings,
  onSelect,
}: CalendarDayProps) {
  const { t } = useLanguage();
  const visible = bookings.slice(0, MAX_VISIBLE);
  const overflow = bookings.length - MAX_VISIBLE;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(date)}
      className={`group relative flex min-h-[88px] flex-col rounded-xl border p-2 text-start transition-all sm:min-h-[120px] sm:p-3 ${
        isToday
          ? "border-accent bg-accent/5 shadow-soft ring-1 ring-accent/20"
          : isCurrentMonth
            ? "border-border/70 bg-bg-surface hover:border-accent-secondary/50 hover:shadow-soft"
            : "border-transparent bg-bg-primary/40 opacity-50"
      }`}
      aria-label={`${dayNumber}, ${bookings.length} ${t("bookingsCount", { count: bookings.length }).replace(String(bookings.length), "").trim() || "bookings"}`}
      disabled={!isCurrentMonth}
    >
      <div className="mb-1.5 flex items-center justify-between gap-1">
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium ${
            isToday
              ? "bg-accent text-white"
              : isCurrentMonth
                ? "text-text-primary group-hover:text-accent"
                : "text-text-secondary"
          }`}
        >
          {dayNumber}
        </span>
        {bookings.length > 0 && isCurrentMonth && (
          <span className="hidden rounded-full bg-accent/10 px-1.5 py-0.5 text-[10px] font-semibold text-accent sm:inline">
            {bookings.length}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 overflow-hidden">
        {visible.map((booking) => (
          <BookingCard key={booking.id} booking={booking} compact />
        ))}
        {overflow > 0 && (
          <span className="text-[10px] font-medium text-accent">+{overflow}</span>
        )}
      </div>
    </button>
  );
}
