import type { Language } from "@/types";

export type TranslationKey =
  | "appName"
  | "appTagline"
  | "navCalendar"
  | "navClients"
  | "navNewBooking"
  | "languageEn"
  | "languageAr"
  | "switchLanguage"
  | "openMenu"
  | "closeMenu"
  | "calendarTitle"
  | "calendarSubtitle"
  | "today"
  | "bookingsCount"
  | "noBookings"
  | "prevMonth"
  | "nextMonth"
  | "clientsTitle"
  | "clientsSubtitle"
  | "searchClients"
  | "searchPlaceholder"
  | "clientName"
  | "phone"
  | "email"
  | "status"
  | "totalBookings"
  | "lastAppointment"
  | "noClientsFound"
  | "statusNew"
  | "statusConfirmed"
  | "statusCompleted"
  | "newBookingTitle"
  | "newBookingSubtitle"
  | "sessionType"
  | "date"
  | "time"
  | "notes"
  | "notesPlaceholder"
  | "submitBooking"
  | "bookingSuccess"
  | "requiredField"
  | "invalidEmail"
  | "selectSession"
  | "selectDate"
  | "selectTime"
  | "sessionWedding"
  | "sessionPortrait"
  | "sessionFamily"
  | "sessionProduct"
  | "sessionCorporate"
  | "formSectionClient"
  | "formSectionSession"
  | "formSectionNotes";

const en: Record<TranslationKey, string> = {
  appName: "StudioFlow",
  appTagline: "Photography studio management",
  navCalendar: "Calendar",
  navClients: "Clients",
  navNewBooking: "New Booking",
  languageEn: "English",
  languageAr: "Arabic",
  switchLanguage: "Switch language",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  calendarTitle: "Schedule",
  calendarSubtitle: "View and manage all studio appointments",
  today: "Today",
  bookingsCount: "{count} bookings",
  noBookings: "No appointments",
  prevMonth: "Previous month",
  nextMonth: "Next month",
  clientsTitle: "Clients",
  clientsSubtitle: "Manage your studio client relationships",
  searchClients: "Search clients",
  searchPlaceholder: "Search by name, email, or phone…",
  clientName: "Client Name",
  phone: "Phone",
  email: "Email",
  status: "Status",
  totalBookings: "Bookings",
  lastAppointment: "Last Session",
  noClientsFound: "No clients match your search",
  statusNew: "New",
  statusConfirmed: "Confirmed",
  statusCompleted: "Completed",
  newBookingTitle: "New Booking",
  newBookingSubtitle: "Schedule a new photography session",
  sessionType: "Session Type",
  date: "Date",
  time: "Time",
  notes: "Notes",
  notesPlaceholder: "Special requests, location details, or equipment needs…",
  submitBooking: "Create Booking",
  bookingSuccess: "Booking created successfully",
  requiredField: "This field is required",
  invalidEmail: "Please enter a valid email address",
  selectSession: "Select session type",
  selectDate: "Select date",
  selectTime: "Select time",
  sessionWedding: "Wedding Session",
  sessionPortrait: "Portrait Session",
  sessionFamily: "Family Session",
  sessionProduct: "Product Photography",
  sessionCorporate: "Corporate Shoot",
  formSectionClient: "Client Details",
  formSectionSession: "Session Details",
  formSectionNotes: "Additional Notes",
};

const ar: Record<TranslationKey, string> = {
  appName: "ستوديو فلو",
  appTagline: "إدارة استوديو التصوير",
  navCalendar: "التقويم",
  navClients: "العملاء",
  navNewBooking: "حجز جديد",
  languageEn: "English",
  languageAr: "العربية",
  switchLanguage: "تغيير اللغة",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  calendarTitle: "الجدول",
  calendarSubtitle: "عرض وإدارة جميع مواعيد الاستوديو",
  today: "اليوم",
  bookingsCount: "{count} حجوزات",
  noBookings: "لا توجد مواعيد",
  prevMonth: "الشهر السابق",
  nextMonth: "الشهر التالي",
  clientsTitle: "العملاء",
  clientsSubtitle: "إدارة علاقات عملاء الاستوديو",
  searchClients: "البحث عن العملاء",
  searchPlaceholder: "ابحث بالاسم أو البريد أو الهاتف…",
  clientName: "اسم العميل",
  phone: "الهاتف",
  email: "البريد الإلكتروني",
  status: "الحالة",
  totalBookings: "الحجوزات",
  lastAppointment: "آخر جلسة",
  noClientsFound: "لا يوجد عملاء مطابقون للبحث",
  statusNew: "جديد",
  statusConfirmed: "مؤكد",
  statusCompleted: "مكتمل",
  newBookingTitle: "حجز جديد",
  newBookingSubtitle: "جدولة جلسة تصوير جديدة",
  sessionType: "نوع الجلسة",
  date: "التاريخ",
  time: "الوقت",
  notes: "ملاحظات",
  notesPlaceholder: "طلبات خاصة، تفاصيل الموقع، أو احتياجات المعدات…",
  submitBooking: "إنشاء الحجز",
  bookingSuccess: "تم إنشاء الحجز بنجاح",
  requiredField: "هذا الحقل مطلوب",
  invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
  selectSession: "اختر نوع الجلسة",
  selectDate: "اختر التاريخ",
  selectTime: "اختر الوقت",
  sessionWedding: "جلسة زفاف",
  sessionPortrait: "جلسة تصوير شخصي",
  sessionFamily: "جلسة عائلية",
  sessionProduct: "تصوير منتجات",
  sessionCorporate: "تصوير مؤسسي",
  formSectionClient: "بيانات العميل",
  formSectionSession: "تفاصيل الجلسة",
  formSectionNotes: "ملاحظات إضافية",
};

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en,
  ar,
};

export const SESSION_TYPE_KEYS: Record<string, TranslationKey> = {
  "Wedding Session": "sessionWedding",
  "Portrait Session": "sessionPortrait",
  "Family Session": "sessionFamily",
  "Product Photography": "sessionProduct",
  "Corporate Shoot": "sessionCorporate",
};

export const SESSION_TYPES = [
  "Wedding Session",
  "Portrait Session",
  "Family Session",
  "Product Photography",
  "Corporate Shoot",
] as const;
