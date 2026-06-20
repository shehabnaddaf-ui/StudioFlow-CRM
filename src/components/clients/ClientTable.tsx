"use client";

import { StatusBadge } from "@/components/ui/StatusBadge";
import { useLanguage } from "@/hooks/useLanguage";
import type { Client, Status } from "@/types";

interface ClientTableProps {
  clients: Client[];
}

function formatDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString(locale === "ar" ? "ar-SA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function statusLabel(status: Status, t: (key: "statusNew" | "statusConfirmed" | "statusCompleted") => string) {
  const map = {
    new: t("statusNew"),
    confirmed: t("statusConfirmed"),
    completed: t("statusCompleted"),
  } as const;
  return map[status];
}

export function ClientTable({ clients }: ClientTableProps) {
  const { t, language } = useLanguage();
  const locale = language === "ar" ? "ar-SA" : "en-US";

  if (clients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-bg-surface py-16 text-center shadow-soft">
        <p className="text-sm text-text-secondary">{t("noClientsFound")}</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-border bg-bg-surface shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-start">
          <thead className="sticky top-0 z-10 bg-bg-primary/95 backdrop-blur-sm">
            <tr className="border-b border-border">
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                {t("clientName")}
              </th>
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                {t("phone")}
              </th>
              <th scope="col" className="hidden px-5 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary md:table-cell">
                {t("email")}
              </th>
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                {t("status")}
              </th>
              <th scope="col" className="hidden px-5 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary sm:table-cell">
                {t("totalBookings")}
              </th>
              <th scope="col" className="hidden px-5 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary lg:table-cell">
                {t("lastAppointment")}
              </th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client, index) => (
              <tr
                key={client.id}
                className={`border-b border-border/60 transition-colors last:border-b-0 hover:bg-accent/[0.03] ${
                  index % 2 === 0 ? "bg-bg-surface" : "bg-bg-primary/30"
                }`}
              >
                <td className="px-5 py-4">
                  <span className="font-medium text-text-primary">{client.name}</span>
                </td>
                <td className="px-5 py-4 text-sm text-text-secondary">{client.phone}</td>
                <td className="hidden px-5 py-4 text-sm text-text-secondary md:table-cell">
                  {client.email}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge
                    status={client.status}
                    label={statusLabel(client.status, t)}
                  />
                </td>
                <td className="hidden px-5 py-4 text-sm font-medium text-text-primary sm:table-cell">
                  {client.totalBookings}
                </td>
                <td className="hidden px-5 py-4 text-sm text-text-secondary lg:table-cell">
                  <time dateTime={client.lastAppointment}>
                    {formatDate(client.lastAppointment, locale)}
                  </time>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
