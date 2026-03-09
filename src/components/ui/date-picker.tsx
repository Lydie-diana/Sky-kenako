"use client";

import { useState, useRef, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfDay,
} from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  minDate?: Date;
  placeholder?: string;
  className?: string;
}

const DAYS = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];

export function DatePicker({
  date,
  onSelect,
  minDate,
  placeholder = "Choisir date",
  className,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(date || new Date());
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Build calendar grid
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let day = calendarStart;
  while (day <= calendarEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  const minDay = minDate ? startOfDay(minDate) : startOfDay(new Date());

  const isDisabled = (d: Date) => isBefore(d, minDay);

  const handleSelect = (d: Date) => {
    if (isDisabled(d)) return;
    onSelect(d);
    setOpen(false);
  };

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => {
          if (!open && date) setCurrentMonth(date);
          setOpen(!open);
        }}
        className="text-sm text-tp/60 bg-transparent p-0 h-auto outline-none cursor-pointer w-full text-left flex items-center gap-1.5 hover:text-tp transition-colors"
      >
        {date ? (
          format(date, "dd MMM yyyy", { locale: fr })
        ) : (
          <span className="text-tp/30">{placeholder}</span>
        )}
      </button>

      {/* Dropdown calendar */}
      {open && (
        <div className="absolute top-full left-0 mt-2 z-50 bg-white rounded-2xl shadow-xl border border-tp/10 p-4 w-[300px] animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-tp/40 hover:text-tp hover:bg-tp/5 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm font-semibold text-tp capitalize">
              {format(currentMonth, "MMMM yyyy", { locale: fr })}
            </span>
            <button
              type="button"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-tp/40 hover:text-tp hover:bg-tp/5 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map((d) => (
              <div
                key={d}
                className="text-[10px] font-medium text-tp/30 text-center py-1 uppercase tracking-wider"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-0.5">
            {days.map((d, i) => {
              const inMonth = isSameMonth(d, currentMonth);
              const selected = date && isSameDay(d, date);
              const disabled = isDisabled(d);
              const today = isSameDay(d, new Date());

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelect(d)}
                  disabled={disabled || !inMonth}
                  className={cn(
                    "h-9 w-full rounded-lg text-sm font-medium transition-all duration-150 relative",
                    !inMonth && "invisible",
                    inMonth && !selected && !disabled && "text-tp/70 hover:bg-tp/5 hover:text-tp",
                    disabled && inMonth && "text-tp/15 cursor-not-allowed",
                    selected && "bg-tp text-white shadow-sm shadow-tp/20",
                    today && !selected && inMonth && !disabled && "ring-1 ring-tp/20"
                  )}
                >
                  {format(d, "d")}
                </button>
              );
            })}
          </div>

          {/* Today shortcut */}
          {!isDisabled(new Date()) && (
            <button
              type="button"
              onClick={() => {
                handleSelect(new Date());
              }}
              className="w-full mt-3 pt-3 border-t border-tp/5 text-xs text-tp/40 hover:text-tp transition-colors text-center"
            >
              Aujourd&apos;hui
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Standalone version with built-in label + icon (for booking page) ───
interface CalendarInputProps {
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  minDate?: Date;
  placeholder?: string;
  label?: string;
  className?: string;
}

export function CalendarInput({
  date,
  onSelect,
  minDate,
  placeholder = "Choisir date",
  label,
  className,
}: CalendarInputProps) {
  const [open, setOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(date || new Date());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let day = calendarStart;
  while (day <= calendarEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  const minDay = minDate ? startOfDay(minDate) : startOfDay(new Date());
  const isDisabled = (d: Date) => isBefore(d, minDay);

  const handleSelect = (d: Date) => {
    if (isDisabled(d)) return;
    onSelect(d);
    setOpen(false);
  };

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Trigger styled as form input */}
      <button
        type="button"
        onClick={() => {
          if (!open && date) setCurrentMonth(date);
          setOpen(!open);
        }}
        className="w-full h-12 pl-11 pr-4 border border-tp/10 rounded-xl text-sm bg-white text-left flex items-center transition-all hover:border-tp/20 focus:outline-none focus:border-tp/30 focus:ring-2 focus:ring-tp/5"
      >
        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-tp/25" />
        {date ? (
          <span className="text-tp">
            {format(date, "EEE dd MMM yyyy", { locale: fr })}
          </span>
        ) : (
          <span className="text-tp/25">{placeholder}</span>
        )}
      </button>

      {/* Calendar dropdown */}
      {open && (
        <div className="absolute top-full left-0 mt-2 z-50 bg-white rounded-2xl shadow-xl border border-tp/10 p-4 w-[300px] animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-tp/40 hover:text-tp hover:bg-tp/5 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm font-semibold text-tp capitalize">
              {format(currentMonth, "MMMM yyyy", { locale: fr })}
            </span>
            <button
              type="button"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-tp/40 hover:text-tp hover:bg-tp/5 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-1">
            {DAYS.map((d) => (
              <div
                key={d}
                className="text-[10px] font-medium text-tp/30 text-center py-1 uppercase tracking-wider"
              >
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {days.map((d, i) => {
              const inMonth = isSameMonth(d, currentMonth);
              const selected = date && isSameDay(d, date);
              const disabled = isDisabled(d);
              const today = isSameDay(d, new Date());

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelect(d)}
                  disabled={disabled || !inMonth}
                  className={cn(
                    "h-9 w-full rounded-lg text-sm font-medium transition-all duration-150 relative",
                    !inMonth && "invisible",
                    inMonth && !selected && !disabled && "text-tp/70 hover:bg-tp/5 hover:text-tp",
                    disabled && inMonth && "text-tp/15 cursor-not-allowed",
                    selected && "bg-tp text-white shadow-sm shadow-tp/20",
                    today && !selected && inMonth && !disabled && "ring-1 ring-tp/20"
                  )}
                >
                  {format(d, "d")}
                </button>
              );
            })}
          </div>

          {!isDisabled(new Date()) && (
            <button
              type="button"
              onClick={() => handleSelect(new Date())}
              className="w-full mt-3 pt-3 border-t border-tp/5 text-xs text-tp/40 hover:text-tp transition-colors text-center"
            >
              Aujourd&apos;hui
            </button>
          )}
        </div>
      )}
    </div>
  );
}
