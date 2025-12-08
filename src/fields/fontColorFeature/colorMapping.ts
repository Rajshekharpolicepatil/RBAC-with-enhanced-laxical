/**
 * Default Color Mapping for Lexical Editor
 *
 * This file contains only the DEFAULT/600 shades from each color palette
 * plus semantic colors, as specified in the design system.
 *
 * Colors use Tailwind classes applied to span tags instead of inline styles.
 */

export interface ColorOption {
  label: string; // Simplified label (e.g., "primary", "secondary")
  textClass: string; // Tailwind text color class (e.g., "text-primary-600")
  bgClass: string; // Tailwind background color class (e.g., "bg-primary-600")
  hexValue: string; // HEX value for display/preview
}

/**
 * Default colors from each palette (600 shade or DEFAULT)
 * Labels are simplified without the "-600" suffix
 * Classes use full Tailwind class names with -600 suffix
 */
export const defaultColors: ColorOption[] = [
  // Primary Colors (Red Scale) - DEFAULT is 600
  {
    label: 'primary',
    textClass: 'text-primary-600',
    bgClass: 'bg-primary-600',
    hexValue: '#FF2727',
  },

  // Secondary Colors (Purple Scale) - DEFAULT is 600
  {
    label: 'secondary',
    textClass: 'text-secondary-600',
    bgClass: 'bg-secondary-600',
    hexValue: '#2C1349',
  },

  // Grey Colors - includes light/dark variants
  {
    label: 'grey-light',
    textClass: 'text-grey-light',
    bgClass: 'bg-grey-light',
    hexValue: '#F8F7FA',
  },
  {
    label: 'grey-dark',
    textClass: 'text-grey-dark',
    bgClass: 'bg-grey-dark',
    hexValue: '#242324',
  },
  {
    label: 'grey',
    textClass: 'text-grey-600',
    bgClass: 'bg-grey-600',
    hexValue: '#4B5563',
  },

  // Error Colors - DEFAULT is 600
  {
    label: 'error',
    textClass: 'text-error-600',
    bgClass: 'bg-error-600',
    hexValue: '#DC2626',
  },

  // Success Colors - DEFAULT is 600
  {
    label: 'success',
    textClass: 'text-success-600',
    bgClass: 'bg-success-600',
    hexValue: '#059669',
  },

  // Warning Colors - DEFAULT is 600
  {
    label: 'warning',
    textClass: 'text-warning-600',
    bgClass: 'bg-warning-600',
    hexValue: '#EA580C',
  },

  // Info Colors - DEFAULT is 600
  {
    label: 'info',
    textClass: 'text-info-600',
    bgClass: 'bg-info-600',
    hexValue: '#2563EB',
  },

  // Neutral Colors - DEFAULT is 600
  {
    label: 'neutral',
    textClass: 'text-neutral-600',
    bgClass: 'bg-neutral-600',
    hexValue: '#525252',
  },

  // Accent Colors - DEFAULT is 600
  {
    label: 'accent',
    textClass: 'text-accent-600',
    bgClass: 'bg-accent-600',
    hexValue: '#DB2777',
  },

  // Semantic Colors (all are defaults, no shades)
  {
    label: 'warm-beige',
    textClass: 'text-semantic-warm-beige',
    bgClass: 'bg-semantic-warm-beige',
    hexValue: '#F5E8DA',
  },
  {
    label: 'light-purple',
    textClass: 'text-semantic-light-purple',
    bgClass: 'bg-semantic-light-purple',
    hexValue: '#E9E3FA',
  },
  {
    label: 'light-green',
    textClass: 'text-semantic-light-green',
    bgClass: 'bg-semantic-light-green',
    hexValue: '#E4F2D4',
  },
  {
    label: 'mint-green',
    textClass: 'text-semantic-mint-green',
    bgClass: 'bg-semantic-mint-green',
    hexValue: '#D6F5E3',
  },
  {
    label: 'light-blue',
    textClass: 'text-semantic-light-blue',
    bgClass: 'bg-semantic-light-blue',
    hexValue: '#D9EAFD',
  },
  {
    label: 'light-yellow',
    textClass: 'text-semantic-light-yellow',
    bgClass: 'bg-semantic-light-yellow',
    hexValue: '#FFF4CC',
  },
  {
    label: 'light-cyan',
    textClass: 'text-semantic-light-cyan',
    bgClass: 'bg-semantic-light-cyan',
    hexValue: '#D4F0F7',
  },
  {
    label: 'light-coral',
    textClass: 'text-semantic-light-coral',
    bgClass: 'bg-semantic-light-coral',
    hexValue: '#FFEAE3',
  },
  {
    label: 'light-grey',
    textClass: 'text-semantic-light-grey',
    bgClass: 'bg-semantic-light-grey',
    hexValue: '#EFEFEF',
  },
  {
    label: 'deep-blue',
    textClass: 'text-semantic-deep-blue',
    bgClass: 'bg-semantic-deep-blue',
    hexValue: '#1E3A8A',
  },
  {
    label: 'purple',
    textClass: 'text-semantic-purple',
    bgClass: 'bg-semantic-purple',
    hexValue: '#6D28D9',
  },
  {
    label: 'green',
    textClass: 'text-semantic-green',
    bgClass: 'bg-semantic-green',
    hexValue: '#059669',
  },
  {
    label: 'orange',
    textClass: 'text-semantic-orange',
    bgClass: 'bg-semantic-orange',
    hexValue: '#EA580C',
  },
  {
    label: 'amber',
    textClass: 'text-semantic-amber',
    bgClass: 'bg-semantic-amber',
    hexValue: '#D97706',
  },
  {
    label: 'pink',
    textClass: 'text-semantic-pink',
    bgClass: 'bg-semantic-pink',
    hexValue: '#DB2777',
  },
  {
    label: 'teal',
    textClass: 'text-semantic-teal',
    bgClass: 'bg-semantic-teal',
    hexValue: '#14B8A6',
  },

  // Common colors for quick access
  {
    label: 'black',
    textClass: 'text-black',
    bgClass: 'bg-black',
    hexValue: '#000000',
  },
  {
    label: 'white',
    textClass: 'text-white',
    bgClass: 'bg-white',
    hexValue: '#FFFFFF',
  },
];

/**
 * Get color option by label
 */
export const getColorByLabel = (label: string): ColorOption | undefined => {
  return defaultColors.find(color => color.label === label);
};

/**
 * Get text class by label
 */
export const getTextClassByLabel = (label: string): string | undefined => {
  return defaultColors.find(color => color.label === label)?.textClass;
};

/**
 * Get background class by label
 */
export const getBgClassByLabel = (label: string): string | undefined => {
  return defaultColors.find(color => color.label === label)?.bgClass;
};
