'use client';

import { cn } from '@/utilities/ui';
import { forwardRef } from 'react';

type H5Element = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';

interface H5Props extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: H5Element;
  className?: string;
  children: React.ReactNode;
}

export const H5 = forwardRef<HTMLHeadingElement, H5Props>(
  ({ as: Component = 'h5', className, children, ...props }, ref) => {
    const classes = cn(
      'font-heading font-medium text-grey-dark',
      'text-heading-xs',
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

H5.displayName = 'H5';
