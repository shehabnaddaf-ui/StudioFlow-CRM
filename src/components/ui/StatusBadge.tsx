import type { Status } from "@/types";

interface StatusBadgeProps {
  status: Status;
  label: string;
}

const statusStyles: Record<Status, string> = {
  new: "bg-amber-50 text-warning border-amber-200/80",
  confirmed: "bg-emerald-50 text-success border-emerald-200/80",
  completed: "bg-sky-50 text-completed border-sky-200/80",
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${statusStyles[status]}`}
    >
      {label}
    </span>
  );
}
