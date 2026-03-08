"use client";

import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  minDate?: Date;
  placeholder?: string;
  className?: string;
}

export function DatePicker({
  date,
  onSelect,
  minDate,
  placeholder = "Choisir date",
  className,
}: DatePickerProps) {
  const minDateStr = minDate
    ? format(minDate, "yyyy-MM-dd")
    : format(new Date(), "yyyy-MM-dd");

  return (
    <input
      type="date"
      value={date ? format(date, "yyyy-MM-dd") : ""}
      min={minDateStr}
      onChange={(e) => {
        const val = e.target.value;
        onSelect(val ? new Date(val + "T00:00:00") : undefined);
      }}
      placeholder={placeholder}
      className={cn(
        "text-sm text-tp/60 bg-transparent border-0 p-0 h-auto outline-none cursor-pointer w-full",
        className
      )}
    />
  );
}
