/**
 * Avatar component with image and initials fallback support.
 */
import { type VariantProps, cva } from 'class-variance-authority';
import { type HTMLAttributes, forwardRef, useEffect, useState } from 'react';

import { cn } from '../../utils/cn';

const avatarVariants = cva(
  'inline-flex items-center justify-center overflow-hidden bg-base-300 text-base-content font-semibold uppercase',
  {
    variants: {
      size: {
        xs: 'h-8 w-8 text-xs',
        sm: 'h-10 w-10 text-sm',
        md: 'h-12 w-12 text-base',
        lg: 'h-14 w-14 text-lg',
        xl: 'h-16 w-16 text-xl',
      },
      shape: {
        rounded: 'rounded-2xl',
        square: 'rounded-xl',
        circle: 'rounded-full',
      },
    },
    defaultVariants: {
      size: 'md',
      shape: 'rounded',
    },
  },
);

function getInitials(name?: string, fallback?: string): string {
  if (fallback) {
    return fallback;
  }

  if (!name) {
    return '?';
  }

  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || '?'
  );
}

/** Props for the {@link Avatar} component. */
export interface AvatarProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  /** Optional image source shown when available. */
  src?: string;
  /** Alternate text applied when rendering an image. */
  alt?: string;
  /** Full display name used to derive initials when no image is shown. */
  name?: string;
  /** Explicit fallback text rendered instead of derived initials. */
  fallback?: string;
}

/**
 * Avatar component for lightweight person or entity identity affordances.
 *
 * @example
 * ```tsx
 * <Avatar name="Dr. Smith" />
 * ```
 */
export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ alt, className, fallback, name, shape, size, src, ...props }, ref) => {
    const [hasImageError, setHasImageError] = useState(false);

    useEffect(() => {
      setHasImageError(false);
    }, [src]);

    const initials = getInitials(name, fallback);
    const imageAlt = alt ?? name ?? 'Avatar';
    const showImage = Boolean(src && !hasImageError);

    return (
      <div ref={ref} className={cn(avatarVariants({ size, shape }), className)} {...props}>
        {showImage ? (
          <img
            src={src}
            alt={imageAlt}
            className="h-full w-full object-cover"
            onError={() => setHasImageError(true)}
          />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </div>
    );
  },
);

Avatar.displayName = 'Avatar';

export { avatarVariants };
