"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="inline-flex rounded-xl border border-border bg-bg-surface p-1 shadow-soft"
      role="group"
      aria-label={t("switchLanguage")}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
          language === "en"
            ? "bg-accent text-white shadow-sm"
            : "text-text-secondary hover:text-text-primary"
        }`}
      >
        {t("languageEn")}
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ar")}
        aria-pressed={language === "ar"}
        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
          language === "ar"
            ? "bg-accent text-white shadow-sm"
            : "text-text-secondary hover:text-text-primary"
        }`}
      >
        {t("languageAr")}
      </button>
    </div>
  );
}
