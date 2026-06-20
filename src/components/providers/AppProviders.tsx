"use client";

import { AppDataProvider } from "@/context/AppDataContext";
import { LanguageProvider } from "@/context/LanguageContext";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AppDataProvider>{children}</AppDataProvider>
    </LanguageProvider>
  );
}
