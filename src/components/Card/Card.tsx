/**
 * Card component for neutral content surfaces.
 */
import { type VariantProps, cva } from 'class-variance-authority';
import { type HTMLAttributes, forwardRef } from 'react';

import { cn } from '../../utils/cn';

const cardVariants = cva('overflow-hidden border border-base-300 text-base-content', {
  variants: {
    tone: {
      default: 'bg-base-100 shadow-sm',
      subtle: 'bg-base-200/40 shadow-none',
      strong: 'bg-base-100 shadow-md',
    },
    padding: {
      none: 'p-0',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    },
    radius: {
      md: 'rounded-2xl',
      lg: 'rounded-[1.5rem]',
    },
  },
  defaultVariants: {
    tone: 'default',
    padding: 'md',
    radius: 'lg',
  },
});

/** Props for the {@link Card} component. */
export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

/**
 * Card surface component for generic panels, tiles, and grouped content blocks.
 *
 * @example
 * ```tsx
 * <Card tone="subtle">Summary content</Card>
 * ```
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, padding, radius, tone, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(cardVariants({ tone, padding, radius }), className)} {...props}>
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';

export { cardVariants };
