'use client';

import { cn } from '@/utilities/ui';
import { forwardRef } from 'react';

type H2Element = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';

interface H2Props extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: H2Element;
  className?: string;
  children: React.ReactNode;
}

export const H2 = forwardRef<HTMLHeadingElement, H2Props>(
  ({ as: Component = 'h2', className, children, ...props }, ref) => {
    const classes = cn(
      'font-heading font-bold text-grey-dark',
      'text-heading-sm sm:text-heading-md lg:text-heading-lg 2xl:text-heading-2xl',
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

H2.displayName = 'H2';
