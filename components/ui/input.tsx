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
        "flex h-12 w-full min-w-0 rounded-md border border-border bg-card px-4 text-base text-foreground outline-none transition-colors duration-150",
        "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
        "file:inline-flex file:h-8 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        "hover:border-input focus-visible:border-foreground focus-visible:bg-secondary",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Input };
