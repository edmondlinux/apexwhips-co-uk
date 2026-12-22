import * as React from "react";
import { Slot as SlotPrimitive } from "radix-ui";;
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-bold uppercase tracking-[0.1em] cursor-pointer transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-brand-500 text-ink-900 border border-brand-500 hover:bg-brand-400 hover:border-brand-400 hover:-translate-y-px",
        destructive:
          "bg-destructive text-ink-900 border border-destructive hover:opacity-90",
        outline:
          "border border-ink-600 bg-transparent text-ink-50 hover:border-brand-500 hover:text-brand-500 hover:-translate-y-px",
        secondary:
          "bg-ink-800 text-ink-50 border border-ink-700 hover:bg-ink-700",
        ghost:
          "text-ink-300 hover:bg-ink-800 hover:text-ink-50",
        link: "text-brand-500 underline-offset-4 hover:underline normal-case tracking-normal font-semibold"
      },
      // Every size clears the 44px minimum touch target.
      size: {
        default: "h-11 px-6 has-[>svg]:px-5",
        sm: "h-11 rounded-md gap-1.5 px-4 text-xs has-[>svg]:px-3",
        lg: "h-13 rounded-md px-8 text-base has-[>svg]:px-6",
        icon: "size-11"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? SlotPrimitive.Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
