'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'golden';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-deep-red-500 text-white hover:bg-deep-red-600 active:bg-deep-red-700 focus-visible:ring-deep-red-300 shadow-sm hover:shadow-md',
  secondary:
    'bg-charcoal-600 text-white hover:bg-charcoal-500 active:bg-charcoal-700 focus-visible:ring-charcoal-300 shadow-sm hover:shadow-md',
  outline:
    'border-2 border-deep-red-500 text-deep-red-500 hover:bg-deep-red-500 hover:text-white active:bg-deep-red-600 focus-visible:ring-deep-red-300',
  ghost:
    'text-charcoal-600 hover:bg-charcoal-50 active:bg-charcoal-100 focus-visible:ring-charcoal-200',
  golden:
    'bg-golden-500 text-white hover:bg-golden-600 active:bg-golden-700 focus-visible:ring-golden-300 shadow-sm hover:shadow-md',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm gap-1.5 rounded-md',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-lg',
  lg: 'px-7 py-3.5 text-base gap-2.5 rounded-xl',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      icon,
      iconLeft,
      iconRight,
      fullWidth = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;
    const resolvedIconLeft = iconLeft ?? icon;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : resolvedIconLeft ? (
          <span className="shrink-0" aria-hidden="true">{resolvedIconLeft}</span>
        ) : null}
        {children}
        {!isLoading && iconRight && (
          <span className="shrink-0" aria-hidden="true">{iconRight}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
