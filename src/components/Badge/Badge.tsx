/**
 * Badge component for compact counts and status pills.
 */
import { type VariantProps, cva } from 'class-variance-authority';
import { type HTMLAttributes, forwardRef } from 'react';

import { cn } from '../../utils/cn';

const badgeVariants = cva('badge font-medium', {
  variants: {
    tone: {
      neutral: 'badge-neutral',
      primary: 'badge-primary',
      secondary: 'badge-secondary',
      accent: 'badge-accent',
      success: 'badge-success',
      warning: 'badge-warning',
      error: 'badge-error',
      outline: 'badge-outline',
      soft: 'border-transparent bg-base-200 text-base-content',
    },
    size: {
      sm: 'badge-sm',
      md: '',
      lg: 'badge-lg',
    },
  },
  defaultVariants: {
    tone: 'neutral',
    size: 'md',
  },
});

/** Props for the {@link Badge} component. */
export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * Badge component for compact count labels, filters, and status pills.
 *
 * @example
 * ```tsx
 * <Badge tone="soft">4 cases</Badge>
 * ```
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, className, size, tone, ...props }, ref) => {
    return (
      <span ref={ref} className={cn(badgeVariants({ tone, size }), className)} {...props}>
        {children}
      </span>
    );
  },
);

Badge.displayName = 'Badge';

export { badgeVariants };
