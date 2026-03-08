"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionProps {
  children: React.ReactNode;
  className?: string;
}

interface AccordionItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

interface AccordionTriggerProps {
  children: React.ReactNode;
  className?: string;
}

interface AccordionContentProps {
  children: React.ReactNode;
  className?: string;
}

// Context for accordion state
import { createContext, useContext } from "react";

const AccordionContext = createContext<{
  openItem: string | null;
  toggle: (value: string) => void;
}>({ openItem: null, toggle: () => {} });

const AccordionItemContext = createContext<{ value: string; isOpen: boolean }>({
  value: "",
  isOpen: false,
});

export function Accordion({ children, className }: AccordionProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (value: string) => {
    setOpenItem((prev) => (prev === value ? null : value));
  };

  return (
    <AccordionContext.Provider value={{ openItem, toggle }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  children,
  className,
}: AccordionItemProps) {
  const { openItem } = useContext(AccordionContext);
  const isOpen = openItem === value;

  return (
    <AccordionItemContext.Provider value={{ value, isOpen }}>
      <div
        className={cn(className)}
        data-state={isOpen ? "open" : "closed"}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({
  children,
  className,
}: AccordionTriggerProps) {
  const { value } = useContext(AccordionItemContext);
  const { openItem, toggle } = useContext(AccordionContext);
  const isOpen = openItem === value;

  return (
    <button
      type="button"
      onClick={() => toggle(value)}
      className={cn(
        "flex w-full items-center justify-between text-left",
        className
      )}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-4 w-4 shrink-0 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

export function AccordionContent({
  children,
  className,
}: AccordionContentProps) {
  const { isOpen } = useContext(AccordionItemContext);

  if (!isOpen) return null;

  return (
    <div className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
