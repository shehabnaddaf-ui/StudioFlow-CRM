"use client";

import { SESSION_TYPE_KEYS } from "@/constants/translations";
import { useLanguage } from "@/hooks/useLanguage";
import type { Booking } from "@/types";

interface BookingCardProps {
  booking: Booking;
  compact?: boolean;
}

export function BookingCard({ booking, compact = false }: BookingCardProps) {
  const { t, language } = useLanguage();
  const sessionKey = SESSION_TYPE_KEYS[booking.sessionType];
  const sessionLabel = sessionKey ? t(sessionKey) : booking.sessionType;

  const timeFormatted = formatTime(booking.time, language);

  if (compact) {
    return (
      <article
        className="group rounded-lg border border-border/80 bg-bg-primary/60 px-2 py-1.5 transition-all hover:border-accent-secondary/60 hover:bg-white hover:shadow-soft"
        aria-label={`${booking.clientName}, ${sessionLabel}, ${timeFormatted}`}
      >
        <p className="truncate text-[11px] font-semibold text-text-primary leading-tight">
          {booking.clientName}
        </p>
        <p className="truncate text-[10px] text-text-secondary leading-tight">
          {timeFormatted} · {sessionLabel}
        </p>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-border bg-bg-surface p-3 shadow-soft transition-all hover:border-accent-secondary/50 hover:shadow-card">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-text-primary">
            {booking.clientName}
          </p>
          <p className="mt-0.5 truncate text-xs text-text-secondary">{sessionLabel}</p>
        </div>
        <time className="shrink-0 rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
          {timeFormatted}
        </time>
      </div>
    </article>
  );
}

function formatTime(time: string, language: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toLocaleTimeString(language === "ar" ? "ar-SA" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
