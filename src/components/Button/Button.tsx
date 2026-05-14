/**
 * Button component with DaisyUI styling and variants.
 */
import { type VariantProps, cva } from 'class-variance-authority';
import { type ButtonHTMLAttributes, forwardRef } from 'react';

import { cn } from '../../utils/cn';

/** Variant, size, shape, and interaction-state class mappings. */
const buttonVariants = cva('btn', {
  variants: {
    variant: {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      accent: 'btn-accent',
      info: 'btn-info',
      success: 'btn-success',
      warning: 'btn-warning',
      error: 'btn-error',
      ghost: 'btn-ghost',
      link: 'btn-link',
      outline: 'btn-outline',
      neutral: 'btn-neutral',
    },
    size: {
      xs: 'btn-xs',
      sm: 'btn-sm',
      md: 'btn-md',
      lg: 'btn-lg',
    },
    shape: {
      default: '',
      wide: 'btn-wide',
      block: 'btn-block',
      circle: 'btn-circle',
      square: 'btn-square',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    shape: 'default',
  },
});

/** Props for the {@link Button} component. */
export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Shows a loading spinner and disables the button. */
  loading?: boolean;
}

/**
 * Button component with DaisyUI variants, sizes, shapes and loading state.
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="lg">Save</Button>
 * ```
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, shape, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, shape }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <span className="loading loading-spinner" />}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';

export { buttonVariants };
