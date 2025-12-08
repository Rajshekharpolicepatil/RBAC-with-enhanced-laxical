'use client';

import { cn } from '@/utilities/ui';
import { forwardRef } from 'react';

type H4Element = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';

interface H4Props extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: H4Element;
  className?: string;
  children: React.ReactNode;
}

export const H4 = forwardRef<HTMLHeadingElement, H4Props>(
  ({ as: Component = 'h4', className, children, ...props }, ref) => {
    const classes = cn(
      'font-heading font-semibold text-grey-dark',
      'text-heading-xs 2xl:text-heading-sm',
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

H4.displayName = 'H4';
