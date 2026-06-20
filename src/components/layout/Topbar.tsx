"use client";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/hooks/useLanguage";

interface TopbarProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export function Topbar({ onMenuToggle, isMenuOpen }: TopbarProps) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-bg-surface/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-text-primary transition-colors hover:border-accent-secondary hover:text-accent"
        >
          {isMenuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        <div>
          <p className="text-base font-bold text-text-primary">{t("appName")}</p>
          <p className="text-[10px] text-text-secondary">{t("appTagline")}</p>
        </div>
      </div>
      <LanguageSwitcher />
    </header>
  );
}
