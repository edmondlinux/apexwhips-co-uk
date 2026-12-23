import * as React from 'react';
import { Slot as SlotPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * Visual variant + size matrix for buttons and token-backed link CTAs.
 *
 * Ported from the Saleor Storefront design system. Disabled styling is handled
 * separately in `buttonClassName` because it differs for links
 * (`aria-disabled`) vs a native `<button disabled>`, and per variant.
 */
export const buttonVariants = cva(
  cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button font-medium',
    'cursor-pointer transition-all duration-200',
    'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  ),
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        'outline-solid':
          'border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
        outline:
          'border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        destructive:
          'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90',
        /** On dark `inverse` bands, where the near-black primary would vanish. */
        inverse: 'bg-background text-foreground hover:bg-background/90',
        link: 'text-foreground underline-offset-4 hover:underline',
      },
      size: {
        // 44px minimum keeps every size a valid touch target.
        default: 'h-11 px-5 text-sm',
        sm: 'h-11 px-4 text-sm',
        lg: 'h-14 px-8 text-base',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

type ButtonClassNameOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Use on `<a>` / `<Link>` with `aria-disabled` instead of native `disabled`. */
  asLink?: boolean;
  className?: string;
};

/** Disabled styles for links that use `aria-disabled` rather than the attribute. */
export const ariaDisabledClassName =
  'aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed';

/** Shared button styles for `<button>` and token-backed link CTAs. */
export function buttonClassName({
  variant = 'default',
  size = 'default',
  asLink = false,
  className,
}: ButtonClassNameOptions = {}) {
  const disabledClassName =
    variant === 'default'
      ? asLink
        ? cn(
            ariaDisabledClassName,
            'aria-disabled:bg-muted aria-disabled:text-muted-foreground aria-disabled:shadow-none hover:aria-disabled:bg-muted',
          )
        : 'disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none hover:disabled:bg-muted'
      : asLink
        ? cn(ariaDisabledClassName, 'aria-disabled:opacity-50')
        : 'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';

  return cn(buttonVariants({ variant, size }), disabledClassName, className);
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? SlotPrimitive.Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonClassName({
          variant: variant ?? undefined,
          size: size ?? undefined,
        }),
        className,
      )}
      {...props}
    />
  );
}

export { Button };
