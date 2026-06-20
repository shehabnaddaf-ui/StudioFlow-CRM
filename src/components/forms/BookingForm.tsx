"use client";

import { useState } from "react";
import { FormCard } from "@/components/forms/FormCard";
import { InputField } from "@/components/forms/InputField";
import { TextareaField } from "@/components/forms/TextareaField";
import { SESSION_TYPES } from "@/constants/translations";
import { useAppData } from "@/context/AppDataContext";
import { useLanguage } from "@/hooks/useLanguage";
import type { BookingFormData } from "@/types";

const emptyForm: BookingFormData = {
  clientName: "",
  email: "",
  phone: "",
  sessionType: "",
  date: "",
  time: "",
  notes: "",
};

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "13:00", "13:30", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
];

type FormErrors = Partial<Record<keyof BookingFormData, string>>;

export function BookingForm() {
  const { t } = useLanguage();
  const { addBooking } = useAppData();
  const [form, setForm] = useState<BookingFormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function updateField<K extends keyof BookingFormData>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSuccess(false);
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.clientName.trim()) next.clientName = t("requiredField");
    if (!form.email.trim()) {
      next.email = t("requiredField");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = t("invalidEmail");
    }
    if (!form.phone.trim()) next.phone = t("requiredField");
    if (!form.sessionType) next.sessionType = t("requiredField");
    if (!form.date) next.date = t("requiredField");
    if (!form.time) next.time = t("requiredField");
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    addBooking(form);
    setForm(emptyForm);
    setSuccess(true);
    setSubmitted(false);
    setTimeout(() => setSuccess(false), 4000);
  }

  const sessionOptions = SESSION_TYPES.map((type) => ({
    value: type,
    label: t(
      type === "Wedding Session"
        ? "sessionWedding"
        : type === "Portrait Session"
          ? "sessionPortrait"
          : type === "Family Session"
            ? "sessionFamily"
            : type === "Product Photography"
              ? "sessionProduct"
              : "sessionCorporate",
    ),
  }));

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-6 animate-fade-in-up" noValidate>
      {success && (
        <div
          role="status"
          className="animate-success rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-success"
        >
          {t("bookingSuccess")}
        </div>
      )}

      <FormCard title={t("formSectionClient")}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <InputField
              id="clientName"
              label={t("clientName")}
              value={form.clientName}
              onChange={(v) => updateField("clientName", v)}
              error={errors.clientName}
              required
            />
          </div>
          <InputField
            id="email"
            label={t("email")}
            type="email"
            value={form.email}
            onChange={(v) => updateField("email", v)}
            error={errors.email}
            required
          />
          <InputField
            id="phone"
            label={t("phone")}
            type="tel"
            value={form.phone}
            onChange={(v) => updateField("phone", v)}
            error={errors.phone}
            required
          />
        </div>
      </FormCard>

      <FormCard title={t("formSectionSession")}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="sessionType" className="block text-sm font-medium text-text-primary">
              {t("sessionType")}
              <span className="ms-1 text-accent" aria-hidden="true">*</span>
            </label>
            <select
              id="sessionType"
              value={form.sessionType}
              onChange={(e) => updateField("sessionType", e.target.value)}
              aria-invalid={errors.sessionType ? "true" : undefined}
              className={`w-full rounded-xl border bg-bg-surface px-4 py-3.5 text-sm text-text-primary shadow-soft transition-colors focus:outline-none focus:ring-2 ${
                errors.sessionType
                  ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                  : "border-border hover:border-accent-secondary/50 focus:border-accent focus:ring-accent/20"
              }`}
            >
              <option value="">{t("selectSession")}</option>
              {sessionOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.sessionType && (
              <p className="text-xs text-red-600" role="alert">{errors.sessionType}</p>
            )}
          </div>

          <InputField
            id="date"
            label={t("date")}
            type="date"
            value={form.date}
            onChange={(v) => updateField("date", v)}
            error={errors.date}
            required
          />

          <div className="space-y-2">
            <label htmlFor="time" className="block text-sm font-medium text-text-primary">
              {t("time")}
              <span className="ms-1 text-accent" aria-hidden="true">*</span>
            </label>
            <select
              id="time"
              value={form.time}
              onChange={(e) => updateField("time", e.target.value)}
              aria-invalid={errors.time ? "true" : undefined}
              className={`w-full rounded-xl border bg-bg-surface px-4 py-3.5 text-sm text-text-primary shadow-soft transition-colors focus:outline-none focus:ring-2 ${
                errors.time
                  ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                  : "border-border hover:border-accent-secondary/50 focus:border-accent focus:ring-accent/20"
              }`}
            >
              <option value="">{t("selectTime")}</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.time && (
              <p className="text-xs text-red-600" role="alert">{errors.time}</p>
            )}
          </div>
        </div>
      </FormCard>

      <FormCard title={t("formSectionNotes")}>
        <TextareaField
          id="notes"
          label={t("notes")}
          value={form.notes}
          onChange={(v) => updateField("notes", v)}
          placeholder={t("notesPlaceholder")}
        />
      </FormCard>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={submitted && Object.keys(errors).length > 0}
          className="w-full rounded-xl bg-accent px-8 py-4 text-sm font-semibold text-white shadow-card transition-all hover:bg-accent/90 hover:shadow-elevated focus:outline-none focus:ring-2 focus:ring-accent/30 sm:w-auto"
        >
          {t("submitBooking")}
        </button>
      </div>
    </form>
  );
}
