'use client';

import { useState } from 'react';
import { H1, H2, H3, H4, H5, Text } from './index';

interface TypographyShowcaseProps {
  className?: string;
}

export const TypographyShowcase: React.FC<TypographyShowcaseProps> = ({
  className,
}) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'components'>(
    'overview'
  );

  const sections = [
    { id: 'overview', label: 'System Overview' },
    { id: 'components', label: 'All Components' },
  ];

  return (
    <div className={`min-h-screen bg-grey-light ${className}`}>
      <div className='max-w-7xl mx-auto px-6 py-8'>
        {/* Header */}
        <div className='text-center space-y-4 py-8 mb-8'>
          <H1>Typography System</H1>
          <Text variant='paragraph' size='lg' color='grey-dark'>
            Semantic typography components with responsive scaling and proper
            HTML structure
          </Text>
        </div>

        {/* Navigation */}
        <div className='border-b border-grey-dark/20 mb-8'>
          <nav className='flex justify-center space-x-8'>
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() =>
                  setActiveSection(section.id as 'overview' | 'components')
                }
                className={`py-3 px-1 border-b-2 font-medium text-paragraph-sm transition-colors ${
                  activeSection === section.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-grey-dark hover:text-secondary-600'
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className='space-y-8'>
          {/* System Overview */}
          {activeSection === 'overview' && (
            <div className='space-y-8'>
              <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                {/* Font Families */}
                <div className='p-8 bg-white rounded-xl border border-grey-light'>
                  <H3 className='mb-6'>Font Families</H3>
                  <div className='space-y-4'>
                    <div className='p-4 bg-secondary-50 rounded-lg'>
                      <div className='font-heading text-heading-lg font-semibold'>
                        Plus Jakarta Sans
                      </div>
                      <Text
                        variant='paragraph'
                        size='sm'
                        color='grey-dark'
                        className='mt-1'
                      >
                        Used for headings and titles
                      </Text>
                    </div>
                    <div className='p-4 bg-secondary-50 rounded-lg'>
                      <div className='font-body text-heading-lg font-semibold'>
                        Poppins
                      </div>
                      <Text
                        variant='paragraph'
                        size='sm'
                        color='grey-dark'
                        className='mt-1'
                      >
                        Used for body text and labels
                      </Text>
                    </div>
                  </div>
                </div>

                <div className='p-8 bg-white rounded-xl border border-grey-light'>
                  <H3 className='mb-6'>Line Heights</H3>
                  <div className='space-y-4'>
                    <div className='p-4 bg-secondary-50 rounded-lg'>
                      <div className='leading-tight text-heading-md'>
                        Tight (100%) - Labels
                      </div>
                      <Text
                        variant='paragraph'
                        size='sm'
                        color='grey-dark'
                        className='mt-1'
                      >
                        Compact spacing for labels and small text
                      </Text>
                    </div>
                    <div className='p-4 bg-secondary-50 rounded-lg'>
                      <div className='leading-relaxed text-heading-md'>
                        Relaxed (140%) - Body & Headings
                      </div>
                      <Text
                        variant='paragraph'
                        size='sm'
                        color='grey-dark'
                        className='mt-1'
                      >
                        Comfortable reading for body text and headings
                      </Text>
                    </div>
                  </div>
                </div>
              </div>

              <div className='p-8 bg-white rounded-xl border border-grey-light'>
                <H3 className='mb-6'>Typography Scale</H3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-heading-4xl font-extrabold text-secondary-600'>
                      56px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      H1 Large
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-heading-3xl font-bold text-secondary-600'>
                      40px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      H1 Desktop
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-heading-2xl font-bold text-secondary-600'>
                      36px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      H1 Tab
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-heading-xl font-bold text-secondary-600'>
                      32px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      H2 Desktop
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-heading-lg font-semibold text-secondary-600'>
                      24px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      H2 Mobile
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-heading-md font-semibold text-secondary-600'>
                      20px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      H3 Desktop
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-paragraph-md font-regular text-secondary-600'>
                      16px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      Body Large
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-paragraph-sm font-regular text-secondary-600'>
                      14px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      Body Desktop
                    </p>
                  </div>
                  <div className='p-4 border border-grey-light rounded-lg'>
                    <div className='text-paragraph-xs font-regular text-secondary-600'>
                      12px
                    </div>
                    <p className='text-paragraph-xs text-grey-dark mt-1'>
                      Body Mobile
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Components Section */}
          {activeSection === 'components' && (
            <div className='space-y-8'>
              <div className='text-center space-y-2'>
                <H2>Typography Components</H2>
                <Text variant='paragraph' size='md' color='grey-dark'>
                  All available typography components with their responsive
                  behavior
                </Text>
              </div>

              {/* Heading Components */}
              <div className='p-8 bg-white rounded-xl border border-grey-light'>
                <H3 className='mb-6'>Heading Components</H3>
                <div className='space-y-6'>
                  <div className='p-6 border border-grey-light rounded-lg'>
                    <H1>H1 Component - Main Page Title</H1>
                    <Text
                      variant='paragraph'
                      size='sm'
                      color='grey-dark'
                      className='mt-2'
                    >
                      Font: Plus Jakarta Sans, Weight: Extrabold, Responsive:
                      24px → 32px → 36px → 40px → 56px
                    </Text>
                  </div>

                  <div className='p-6 border border-grey-light rounded-lg'>
                    <H2>H2 Component - Section Title</H2>
                    <Text
                      variant='paragraph'
                      size='sm'
                      color='grey-dark'
                      className='mt-2'
                    >
                      Font: Plus Jakarta Sans, Weight: Bold, Responsive: 20px →
                      24px → 24px → 32px → 40px
                    </Text>
                  </div>

                  <div className='p-6 border border-grey-light rounded-lg'>
                    <H3>H3 Component - Subsection Title</H3>
                    <Text
                      variant='paragraph'
                      size='sm'
                      color='grey-dark'
                      className='mt-2'
                    >
                      Font: Plus Jakarta Sans, Weight: Semibold, Responsive:
                      16px → 16px → 16px → 20px → 24px
                    </Text>
                  </div>

                  <div className='p-6 border border-grey-light rounded-lg'>
                    <H4>H4 Component - Minor Section Title</H4>
                    <Text
                      variant='paragraph'
                      size='sm'
                      color='grey-dark'
                      className='mt-2'
                    >
                      Font: Plus Jakarta Sans, Weight: Semibold, Responsive:
                      16px → 16px → 16px → 16px → 20px
                    </Text>
                  </div>

                  <div className='p-6 border border-grey-light rounded-lg'>
                    <H5>H5 Component - Small Section Title</H5>
                    <Text
                      variant='paragraph'
                      size='sm'
                      color='grey-dark'
                      className='mt-2'
                    >
                      Font: Plus Jakarta Sans, Weight: Medium, Responsive: 16px
                      → 16px → 16px → 16px → 16px
                    </Text>
                  </div>
                </div>
              </div>

              {/* Text Components */}
              <div className='p-8 bg-white rounded-xl border border-grey-light'>
                <H3 className='mb-6'>Text Components</H3>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                  <div className='space-y-4'>
                    <div className='p-4 bg-secondary-50 rounded-lg'>
                      <H4 className='text-heading-md font-semibold text-secondary-600 mb-2'>
                        Paragraph Variant
                      </H4>
                      <Text variant='paragraph' size='sm' color='grey-dark'>
                        Poppins with 140% line height
                      </Text>
                    </div>

                    <div className='space-y-3'>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='paragraph' size='lg'>
                          Large paragraph text for emphasis
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: lg
                        </div>
                      </div>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='paragraph' size='md'>
                          Medium paragraph text - default size
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: md
                        </div>
                      </div>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='paragraph' size='sm'>
                          Small paragraph text for secondary content
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: sm
                        </div>
                      </div>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='paragraph' size='xs'>
                          Extra small paragraph text for captions
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: xs
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='space-y-4'>
                    <div className='p-4 bg-primary-50 rounded-lg'>
                      <H4 className='text-heading-md font-semibold text-secondary-600 mb-2'>
                        Label Variant
                      </H4>
                      <Text variant='paragraph' size='sm' color='grey-dark'>
                        Poppins with 100% line height
                      </Text>
                    </div>

                    <div className='space-y-3'>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='label' size='lg'>
                          Large label text
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: lg
                        </div>
                      </div>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='label' size='md'>
                          Medium label text - default size
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: md
                        </div>
                      </div>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='label' size='sm'>
                          Small label text
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: sm
                        </div>
                      </div>
                      <div className='p-4 border border-grey-light rounded-lg bg-white'>
                        <Text variant='label' size='xs'>
                          Extra small label text
                        </Text>
                        <div className='mt-2 text-paragraph-xs text-grey-dark'>
                          Size: xs
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
