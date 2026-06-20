"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { initialBookings } from "@/data/bookings";
import { initialClients } from "@/data/clients";
import type { Booking, BookingFormData, Client } from "@/types";

interface AppDataContextValue {
  bookings: Booking[];
  clients: Client[];
  addBooking: (data: BookingFormData) => Booking;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

function generateId(prefix: string) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [clients, setClients] = useState<Client[]>(initialClients);

  const addBooking = useCallback((data: BookingFormData): Booking => {
    const newBooking: Booking = {
      id: generateId("b"),
      ...data,
      status: "new",
    };

    setBookings((prev) => [...prev, newBooking]);

    setClients((prev) => {
      const existingIndex = prev.findIndex(
        (c) => c.email.toLowerCase() === data.email.toLowerCase(),
      );

      if (existingIndex >= 0) {
        return prev.map((client, i) =>
          i === existingIndex
            ? {
                ...client,
                name: data.clientName,
                phone: data.phone,
                totalBookings: client.totalBookings + 1,
                lastAppointment: data.date,
                status: "new",
              }
            : client,
        );
      }

      const newClient: Client = {
        id: generateId("c"),
        name: data.clientName,
        email: data.email,
        phone: data.phone,
        status: "new",
        totalBookings: 1,
        lastAppointment: data.date,
      };

      return [newClient, ...prev];
    });

    return newBooking;
  }, []);

  const value = useMemo(
    () => ({ bookings, clients, addBooking }),
    [bookings, clients, addBooking],
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider");
  }
  return context;
}
