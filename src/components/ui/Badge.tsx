import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type BadgeColor =
  | 'red'
  | 'green'
  | 'golden'
  | 'charcoal'
  | 'cream'
  | 'blue'
  | 'orange';

type BadgeVariant =
  | BadgeColor
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

type BadgeSize = 'sm' | 'md';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: BadgeColor;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const colorStyles: Record<BadgeColor, string> = {
  red: 'bg-deep-red-50 text-deep-red-600 ring-deep-red-200',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  golden: 'bg-golden-50 text-golden-700 ring-golden-200',
  charcoal: 'bg-charcoal-50 text-charcoal-600 ring-charcoal-200',
  cream: 'bg-cream-200 text-charcoal-500 ring-cream-400',
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  orange: 'bg-orange-50 text-orange-700 ring-orange-200',
};

const variantToColor: Record<BadgeVariant, BadgeColor> = {
  default: 'cream',
  primary: 'red',
  secondary: 'charcoal',
  success: 'green',
  warning: 'orange',
  danger: 'red',
  info: 'blue',
  red: 'red',
  green: 'green',
  golden: 'golden',
  charcoal: 'charcoal',
  cream: 'cream',
  blue: 'blue',
  orange: 'orange',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
};

function Badge({
  color,
  variant,
  size = 'md',
  className,
  children,
  ...props
}: BadgeProps) {
  const resolvedColor: BadgeColor =
    color ?? (variant ? variantToColor[variant] : 'cream');

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full ring-1 ring-inset whitespace-nowrap',
        colorStyles[resolvedColor],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Badge };
export type { BadgeProps, BadgeColor, BadgeVariant, BadgeSize };
