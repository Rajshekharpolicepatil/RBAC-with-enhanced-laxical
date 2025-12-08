import { cn } from '@/utilities/ui';
import React from 'react';

export interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  background?: string;
  ariaLabelledby?: string;
  id?: string;
  sectionId?: string;
  sectionClassName?: string;
}

/**
 * Main section wrapper component for consistent spacing and layout.
 *
 * Spacing configuration:
 * - 1376px+: 112px horizontal, 128px vertical
 * - 1024px+: 80px horizontal, 128px vertical
 * - 640px+: 32px horizontal, 96px vertical
 * - Below 640px: 16px horizontal, 64px vertical
 */
export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className = '',
  background = 'bg-grey-light',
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
        'section__wrapper', // Base BEM class
        sectionClassName, // BEM modifier class
        // Vertical spacing: 64px mobile, 96px tablet, 128px desktop+
        'py-token-11 sm:py-token-14',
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
