/**
 * Input component with optional leading and trailing adornments.
 */
import { type VariantProps, cva } from 'class-variance-authority';
import { type InputHTMLAttributes, type ReactNode, forwardRef } from 'react';

import { cn } from '../../utils/cn';

const inputVariants = cva(
  'flex w-full items-center gap-2 border border-base-300 bg-base-100 text-base-content shadow-sm transition-colors focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15',
  {
    variants: {
      size: {
        sm: 'min-h-10 rounded-xl px-3 text-sm',
        md: 'min-h-12 rounded-2xl px-4 text-sm',
        lg: 'min-h-14 rounded-2xl px-4 text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

/** Props for the {@link Input} component. */
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /** Optional visual affordance rendered before the input element. */
  leadingAdornment?: ReactNode;
  /** Optional visual affordance rendered after the input element. */
  trailingAdornment?: ReactNode;
  /** Optional classes applied directly to the native input element. */
  inputClassName?: string;
}

/**
 * Input component built for generic form entry and search-style compositions.
 *
 * @example
 * ```tsx
 * <Input placeholder="Search cases" leadingAdornment={<SearchIcon />} />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      disabled,
      inputClassName,
      leadingAdornment,
      size,
      trailingAdornment,
      type = 'text',
      ...props
    },
    ref,
  ) => {
    return (
      <div
        className={cn(
          inputVariants({ size }),
          disabled && 'cursor-not-allowed opacity-70',
          className,
        )}
      >
        {leadingAdornment ? (
          <span className="shrink-0 text-base-content/55" aria-hidden="true">
            {leadingAdornment}
          </span>
        ) : null}

        <input
          ref={ref}
          type={type}
          disabled={disabled}
          className={cn(
            'min-w-0 grow bg-transparent text-inherit outline-none placeholder:text-base-content/45 disabled:cursor-not-allowed',
            inputClassName,
          )}
          {...props}
        />

        {trailingAdornment ? (
          <span className="shrink-0 text-base-content/55" aria-hidden="true">
            {trailingAdornment}
          </span>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';

export { inputVariants };
