'use client';

import { cn } from '@/utilities/ui';
import { forwardRef } from 'react';

type TextElement = 'p' | 'div' | 'span' | 'label' | 'small';

type TextVariant = 'paragraph' | 'label';
type TextSize = 'xs' | 'sm' | 'md' | 'lg';
type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: TextElement;
  variant?: TextVariant;
  size?: TextSize;
  weight?: TextWeight;
  className?: string;
  children: React.ReactNode;
}

// Variant mapping (line heights now handled by fontSize classes)
const variantMap: Record<TextVariant, string> = {
  paragraph: 'font-body',
  label: 'font-body',
};

// Size mapping by variant
const sizeMap: Record<TextVariant, Record<TextSize, string>> = {
  paragraph: {
    xs: 'text-paragraph-xs lg:text-paragraph-xs 2xl:text-paragraph-sm', // 12px -> 12px -> 14px
    sm: 'text-paragraph-xs lg:text-paragraph-sm 2xl:text-paragraph-md', // 12px -> 14px -> 16px
    md: 'text-paragraph-xs lg:text-paragraph-sm 2xl:text-paragraph-md', // 12px -> 14px -> 16px (default paragraph)
    lg: 'text-paragraph-sm lg:text-paragraph-md 2xl:text-paragraph-md', // 14px -> 16px -> 16px
  },
  label: {
    xs: 'text-label-xs lg:text-label-xs 2xl:text-label-sm', // 12px -> 12px -> 14px
    sm: 'text-label-xs lg:text-label-xs 2xl:text-label-sm', // 12px -> 12px -> 14px
    md: 'text-label-xs lg:text-label-xs 2xl:text-label-sm', // 12px -> 12px -> 14px (default label)
    lg: 'text-label-xs lg:text-label-sm 2xl:text-label-md', // 12px -> 14px -> 16px
  },
};

// Weight mapping
const weightMap: Record<TextWeight, string> = {
  regular: 'font-regular',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Text = forwardRef<any, TextProps>(
  (
    {
      as: Component = 'p',
      variant = 'paragraph',
      size = 'md',
      weight = 'regular',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      'text-grey-dark', // Default color
      variantMap[variant],
      sizeMap[variant][size],
      weightMap[weight],
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

Text.displayName = 'Text';
