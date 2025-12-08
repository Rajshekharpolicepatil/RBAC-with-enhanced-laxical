'use client';

import { cn } from '@/utilities/ui';
import { forwardRef } from 'react';

type H3Element = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';

interface H3Props extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: H3Element;
  className?: string;
  children: React.ReactNode;
}

export const H3 = forwardRef<HTMLHeadingElement, H3Props>(
  ({ as: Component = 'h3', className, children, ...props }, ref) => {
    const classes = cn(
      'font-heading font-bold text-grey-dark',
      'text-heading-xs md:text-heading-sm 2xl:text-heading-md',
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

H3.displayName = 'H3';
