import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cn } from './Button';

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('card p-6', className)} {...props} />
  )
);
Card.displayName = 'Card';
