import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // h-12 and text-base: 48px clears the touch target, and a 16px font
        // stops iOS zooming the viewport on focus.
        "flex h-12 w-full min-w-0 rounded-md border border-ink-700 bg-ink-850 px-4 text-base text-ink-50 outline-none transition-colors duration-150",
        "placeholder:text-ink-500 selection:bg-brand-500 selection:text-ink-900",
        "file:inline-flex file:h-8 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink-50",
        "hover:border-ink-600 focus-visible:border-brand-500 focus-visible:bg-ink-800",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Input };
