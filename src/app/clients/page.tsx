"use client";

import { useMemo, useState } from "react";
import { ClientTable } from "@/components/clients/ClientTable";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SearchInput } from "@/components/ui/SearchInput";
import { useAppData } from "@/context/AppDataContext";
import { useLanguage } from "@/hooks/useLanguage";

export default function ClientsPage() {
  const { t } = useLanguage();
  const { clients } = useAppData();
  const [search, setSearch] = useState("");

  const filteredClients = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return clients;
    return clients.filter(
      (client) =>
        client.name.toLowerCase().includes(query) ||
        client.email.toLowerCase().includes(query) ||
        client.phone.includes(query),
    );
  }, [clients, search]);

  return (
    <AppShell>
      <PageHeader title={t("clientsTitle")} subtitle={t("clientsSubtitle")} />
      <div className="mb-6">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder={t("searchPlaceholder")}
          label={t("searchClients")}
        />
      </div>
      <ClientTable clients={filteredClients} />
    </AppShell>
  );
}
