import { cn } from '@/utilities/ui';
import React from 'react';

export interface BannerSectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  background?: string;
  ariaLabelledby?: string;
  id?: string;
  sectionId?: string;
  sectionClassName?: string;
}

/**
 * Banner section wrapper component for ad/promotional sections with different spacing.
 *
 * Spacing configuration:
 * - 1376px+: 112px horizontal, 112px vertical
 * - 1024px+: 80px horizontal, 80px vertical
 * - 640px+: 32px horizontal, 80px vertical
 * - Below 640px: 16px horizontal, 40px vertical
 */
export const BannerSectionWrapper: React.FC<BannerSectionWrapperProps> = ({
  children,
  className = '',
  background,
  ariaLabelledby,
  id,
  sectionId,
  sectionClassName,
}) => {
  const finalId = sectionId || id;
  return (
    <section
      id={finalId}
      className={cn(
        'banner__wrapper', // Base BEM class
        sectionClassName, // BEM modifier class
        // Vertical spacing: 40px mobile, 80px tablet+, 80px desktop, 112px xl
        'py-token-8 sm:py-token-13 lg:py-token-13 xl:py-token-15',
        // Horizontal spacing: 16px mobile, 32px tablet, 80px desktop, 112px xl
        'px-token-4 sm:px-token-7 lg:px-token-13 xl:px-token-15',
        background,
        className
      )}
      aria-labelledby={ariaLabelledby}
    >
      <div className='mx-auto max-w-8xl'>{children}</div>
    </section>
  );
};
