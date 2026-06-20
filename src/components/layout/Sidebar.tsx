"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/hooks/useLanguage";

const navItems = [
  { href: "/calendar", key: "navCalendar" as const, icon: CalendarIcon },
  { href: "/clients", key: "navClients" as const, icon: ClientsIcon },
  { href: "/bookings", key: "navNewBooking" as const, icon: BookingIcon },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <aside className="flex h-full flex-col">
      <div className="border-b border-border/60 px-6 py-7">
        <Link href="/calendar" onClick={onNavigate} className="group block">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
              <StudioIcon />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-text-primary">
                {t("appName")}
              </p>
              <p className="text-[11px] text-text-secondary">{t("appTagline")}</p>
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-6" aria-label="Main navigation">
        {navItems.map(({ href, key, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-accent text-white shadow-soft"
                  : "text-text-secondary hover:bg-bg-primary hover:text-text-primary"
              }`}
            >
              <Icon active={isActive} />
              {t(key)}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border/60 px-4 py-5">
        <LanguageSwitcher />
      </div>
    </aside>
  );
}

function StudioIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7V4h3" />
      <path d="M17 4h3v3" />
      <path d="M4 17v3h3" />
      <path d="M17 20h3v-3" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CalendarIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "opacity-100" : "opacity-70"}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function ClientsIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "opacity-100" : "opacity-70"}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function BookingIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "opacity-100" : "opacity-70"}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
