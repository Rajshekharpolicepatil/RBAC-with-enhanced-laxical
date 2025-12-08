'use client';

import { cn } from '@/utilities/ui';
import { forwardRef } from 'react';

type H1Element = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';

interface H1Props extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: H1Element;
  className?: string;
  children: React.ReactNode;
}

export const H1 = forwardRef<HTMLHeadingElement, H1Props>(
  ({ as: Component = 'h1', className, children, ...props }, ref) => {
    const classes = cn(
      'font-heading font-extrabold text-grey-dark',
      'text-heading-md sm:text-heading-lg md:text-heading-xl lg:text-heading-2xl 2xl:text-heading-4xl',
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

H1.displayName = 'H1';
