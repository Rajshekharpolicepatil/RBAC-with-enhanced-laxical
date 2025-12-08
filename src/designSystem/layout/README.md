# Section Wrapper Components

Consistent section wrapper components for standardized spacing and layout across all sections.

## Components

### SectionWrapper

Main section wrapper for regular content sections.

**Spacing Configuration:**

- **1376px+**: 112px horizontal, 128px vertical
- **1024px+**: 80px horizontal, 128px vertical
- **640px+**: 32px horizontal, 96px vertical
- **Below 640px**: 16px horizontal, 64px vertical

### BannerSectionWrapper

Banner section wrapper for ad/promotional sections with tighter spacing.

**Spacing Configuration:**

- **1376px+**: 112px horizontal, 112px vertical
- **1024px+**: 80px horizontal, 80px vertical
- **640px+**: 32px horizontal, 80px vertical
- **Below 640px**: 16px horizontal, 40px vertical

## Usage

### Basic Usage

```tsx
import { SectionWrapper, BannerSectionWrapper } from '@/designSystem/layout';

// Main content section
<SectionWrapper>
  <div>Your content here</div>
</SectionWrapper>

// Banner/promotional section
<BannerSectionWrapper>
  <div>Your banner content here</div>
</BannerSectionWrapper>
```

### With Custom Background

```tsx
<SectionWrapper background='bg-primary-50'>
  <div>Content with custom background</div>
</SectionWrapper>
```

### With Accessibility Attributes

```tsx
<SectionWrapper ariaLabelledby='section-heading' id='main-content'>
  <h2 id='section-heading'>Section Title</h2>
  <div>Content here</div>
</SectionWrapper>
```

### With Custom Styling

```tsx
<SectionWrapper
  background='bg-gradient-to-r from-primary-50 to-secondary-50'
  className='border-t-4 border-primary-600'
>
  <div>Content with custom styling</div>
</SectionWrapper>
```

## Migration Guide

### Before (Old Pattern)

```tsx
<section className='bg-grey-light px-token-4 pt-token-11 pb-token-5 md:px-token-7 md:py-token-15 lg:px-token-13'>
  <div className='mx-auto max-w-8xl'>{/* content */}</div>
</section>
```

### After (New Pattern)

```tsx
<SectionWrapper background='bg-grey-light'>{/* content */}</SectionWrapper>
```

## Props

### SectionWrapperProps

- `children: React.ReactNode` - Content to wrap
- `className?: string` - Additional CSS classes
- `background?: string` - Background color class (default: 'bg-grey-light')
- `ariaLabelledby?: string` - ID of element that labels this section
- `id?: string` - Section ID

### BannerSectionWrapperProps

Same as SectionWrapperProps.

## Benefits

1. **Consistency**: Enforced spacing across all sections
2. **Maintainability**: Single source of truth for section styling
3. **Accessibility**: Built-in semantic HTML and ARIA support
4. **Type Safety**: Full TypeScript support
5. **Flexibility**: Customizable background and styling
6. **Documentation**: Storybook examples and usage patterns

## Enforcement

To ensure consistent usage:

1. **Code Review**: Check that all sections use wrapper components
2. **ESLint Rules**: Consider adding custom rules to flag non-wrapper sections
3. **Documentation**: Reference this guide in team documentation
4. **Storybook**: Use interactive examples for reference

## Examples

See the Storybook stories for comprehensive examples:

- Main Section Wrapper
- Banner Section Wrapper
- Background Variants
- Accessibility Features
- Custom Styling
- Spacing Comparison
