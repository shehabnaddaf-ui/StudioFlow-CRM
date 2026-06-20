export type Status = "new" | "confirmed" | "completed";

export interface Booking {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  sessionType: string;
  date: string;
  time: string;
  notes: string;
  status: Status;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: Status;
  totalBookings: number;
  lastAppointment: string;
}

export interface BookingFormData {
  clientName: string;
  email: string;
  phone: string;
  sessionType: string;
  date: string;
  time: string;
  notes: string;
}

export type Language = "en" | "ar";
