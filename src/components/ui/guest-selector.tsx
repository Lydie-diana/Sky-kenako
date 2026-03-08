"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface GuestSelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function GuestSelector({
  value,
  onChange,
  min = 1,
  max = 10,
  className,
}: GuestSelectorProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="h-6 w-6 rounded-full border border-tp/20 flex items-center justify-center text-tp/50 hover:border-tp hover:text-tp disabled:opacity-30 transition-colors"
      >
        <Minus className="h-3 w-3" />
      </button>
      <span className="text-sm text-tp/60 min-w-[60px] text-center">
        {value} {value > 1 ? "pers." : "pers."}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="h-6 w-6 rounded-full border border-tp/20 flex items-center justify-center text-tp/50 hover:border-tp hover:text-tp disabled:opacity-30 transition-colors"
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}
