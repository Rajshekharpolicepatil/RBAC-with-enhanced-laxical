'use client';

import { useState, useMemo } from 'react';
import { Copy, Check, Search, Palette, Eye, Type, Square } from 'lucide-react';

interface ColorProps {
  className?: string;
}

interface ColorShades {
  [key: string]: string;
}

interface ColorData {
  primary: ColorShades;
  secondary: ColorShades;
  grey: ColorShades;
  error: ColorShades;
  success: ColorShades;
  warning: ColorShades;
  info: ColorShades;
  neutral: ColorShades;
  accent: ColorShades;
  semantic: ColorShades;
}

// Color data from your Tailwind config
const colorData: ColorData = {
  primary: {
    50: '#FFE9E9',
    100: '#EBD7D7',
    200: '#FFBCBC',
    300: '#FF9C9C',
    400: '#FF6E6E',
    500: '#FF5252',
    600: '#FF2727',
    700: '#E82323',
    800: '#B51C1C',
    900: '#8C1515',
    1000: '#6B1010',
  },
  secondary: {
    50: '#EAE7ED',
    100: '#DEDBE1',
    200: '#BEB6C7',
    300: '#9E92AB',
    400: '#726185',
    500: '#56426D',
    600: '#2C1349',
    700: '#281142',
    800: '#1F0D34',
    900: '#180A28',
    1000: '#12081F',
  },
  grey: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
    1000: '#000000',
    light: '#F8F7FA',
    dark: '#242324',
  },
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
    1000: '#450A0A',
  },
  success: {
    50: '#E4F2D4',
    100: '#D6F5E3',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#059669',
    700: '#15803D',
    800: '#166534',
    900: '#14532D',
    1000: '#052E16',
  },
  warning: {
    50: '#FFF4CC',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#D97706',
    600: '#EA580C',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
    1000: '#451A03',
  },
  info: {
    50: '#D9EAFD',
    100: '#D4F0F7',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#14B8A6',
    600: '#2563EB',
    700: '#1E3A8A',
    800: '#1E40AF',
    900: '#1E3A8A',
    1000: '#172554',
  },
  neutral: {
    50: '#F5E8DA',
    100: '#EFEFEF',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    1000: '#000000',
  },
  accent: {
    50: '#FDF2F8',
    100: '#FCE7F3',
    200: '#FBCFE8',
    300: '#F9A8D4',
    400: '#F472B6',
    500: '#EC4899',
    600: '#DB2777',
    700: '#BE185D',
    800: '#9D174D',
    900: '#831843',
    1000: '#500724',
  },
  semantic: {
    'warm-beige': '#F5E8DA',
    'light-purple': '#E9E3FA',
    'light-green': '#E4F2D4',
    'mint-green': '#D6F5E3',
    'light-blue': '#D9EAFD',
    'light-yellow': '#FFF4CC',
    'light-cyan': '#D4F0F7',
    'light-coral': '#FFEAE3',
    'light-grey': '#EFEFEF',
    'deep-blue': '#1E3A8A',
    purple: '#6D28D9',
    green: '#059669',
    orange: '#EA580C',
    amber: '#D97706',
    pink: '#DB2777',
    teal: '#14B8A6',
  },
};

// Utility types and their descriptions
interface UtilityType {
  key: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const utilityTypes: UtilityType[] = [
  {
    key: 'bg',
    name: 'Background',
    icon: Square,
    description: 'Background colors',
  },
  { key: 'text', name: 'Text', icon: Type, description: 'Text colors' },
  { key: 'border', name: 'Border', icon: Square, description: 'Border colors' },
  {
    key: 'shadow',
    name: 'Shadow',
    icon: Square,
    description: 'Drop shadow colors',
  },
];

interface CopyButtonProps {
  text: string;
  label?: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ text, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Copy failed - could implement user notification here
      if (process.env.NODE_ENV === 'development') {
        console.error('Failed to copy: ', err);
      }
    }
  };

  return (
    <button
      onClick={handleCopy}
      className='inline-flex items-center gap-1 rounded px-2 py-1 paragraph-lg font-medium transition-colors hover:bg-grey-100'
      title={`Copy ${label || text}`}
    >
      {copied ? (
        <Check className='h-3 w-3 text-success-100' />
      ) : (
        <Copy className='h-3 w-3 text-grey-500' />
      )}
      <span className='text-grey-600'>
        {copied ? 'Copied!' : label || text}
      </span>
    </button>
  );
};

export interface ColorItemProps {
  colorKey: string;
  shade: string;
  hex: string;
  selectedUtility: string;
}

export const ColorItem: React.FC<ColorItemProps> = ({
  colorKey,
  shade,
  hex,
  selectedUtility,
}) => {
  const getTextColor = (hex: string): string => {
    // Convert hex to RGB
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? 'text-grey-900' : 'text-white';
  };

  const className = `${colorKey}-${shade}`;
  const utilityClass = `${selectedUtility}-${className}`;
  const textColor = getTextColor(hex);

  // Demo content based on utility type
  const getDemoContent = (): React.JSX.Element => {
    switch (selectedUtility) {
      case 'bg':
        return (
          <div
            className={`flex h-20 w-full items-center justify-center rounded-t-lg font-medium ${utilityClass} ${textColor}`}
          >
            {shade}
          </div>
        );
      case 'text':
        return (
          <div className='flex h-20 w-full items-center justify-center rounded-t-lg bg-grey-light font-medium'>
            <span className={utilityClass}>{shade}</span>
          </div>
        );
      case 'border':
        return (
          <div
            className={`flex h-20 w-full items-center justify-center rounded-t-lg border-4 bg-grey-light font-medium ${utilityClass}`}
          >
            <span className='text-grey-dark'>{shade}</span>
          </div>
        );
      case 'shadow':
        return (
          <div className='flex h-20 w-full items-center justify-center rounded-t-lg bg-grey-light p-2'>
            <div
              className={`flex h-12 w-16 items-center justify-center rounded bg-grey-light paragraph-lg font-medium text-grey-dark ${utilityClass}`}
            >
              {shade}
            </div>
          </div>
        );
      default:
        return (
          <div
            className={`flex h-20 w-full items-center justify-center rounded-t-lg font-medium ${utilityClass} ${textColor}`}
          >
            {shade}
          </div>
        );
    }
  };

  return (
    <div className='overflow-hidden rounded-lg border border-grey-200 bg-grey-light shadow-sm'>
      {getDemoContent()}
      <div className='space-y-2 p-3'>
        <div className='flex items-center justify-between'>
          <span className='font-medium text-grey-dark'>{shade}</span>
          <CopyButton text={hex} label='Hex' />
        </div>
        <div className='paragraph-lg text-grey-600'>{hex}</div>
        <div className='flex items-center justify-between'>
          <code className='rounded bg-grey-100 px-2 py-1 paragraph-lg'>
            {utilityClass}
          </code>
          <CopyButton text={utilityClass} label='Class' />
        </div>
      </div>
    </div>
  );
};

export interface ColorPaletteProps {
  title: string;
  colors: ColorShades;
  colorKey: string;
  selectedUtility: string;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  title,
  colors,
  colorKey,
  selectedUtility,
}) => (
  <div className='mb-8'>
    {title && (
      <h3 className='mb-4 flex items-center gap-2 text-xl font-semibold text-secondary-600'>
        <Palette className='h-5 w-5' />
        {title}
      </h3>
    )}
    <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'>
      {Object.entries(colors).map(([shade, hex]) => (
        <ColorItem
          key={shade}
          colorKey={colorKey}
          shade={shade}
          hex={hex}
          selectedUtility={selectedUtility}
        />
      ))}
    </div>
  </div>
);

export function Color({ className = '' }: ColorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUtility, setSelectedUtility] = useState('bg');

  const filteredColors = useMemo((): ColorData => {
    if (!searchTerm) return colorData;

    const filtered: ColorData = {} as ColorData;
    Object.entries(colorData).forEach(([colorKey, shades]) => {
      const matchingShades: ColorShades = {};
      Object.entries(shades).forEach(([shade, hex]) => {
        if (
          colorKey.toLowerCase().includes(searchTerm.toLowerCase()) ||
          shade.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (hex as string).toLowerCase().includes(searchTerm.toLowerCase())
        ) {
          matchingShades[shade] = hex as string;
        }
      });
      if (Object.keys(matchingShades).length > 0) {
        filtered[colorKey as keyof ColorData] = matchingShades;
      }
    });
    return filtered;
  }, [searchTerm]);

  return (
    <div className={`max-w-7xl mx-auto p-8 ${className}`}>
      {/* Header */}
      <div className='mb-8'>
        <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
          <div>
            <h1 className='mb-2 text-3xl font-bold text-secondary-600'>
              Design System Colors
            </h1>
            <p className='text-grey-dark'>
              Comprehensive color palette with semantic colors, interactive
              utilities and design tokens
            </p>
          </div>

          <div className='flex w-full flex-col gap-3 sm:w-auto sm:flex-row'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-grey-500' />
              <input
                type='text'
                placeholder='Search colors...'
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className='w-full rounded-lg border border-grey-300 py-2 pl-9 pr-4 focus:border-primary-600 focus:ring-2 focus:ring-primary-600 sm:w-64'
              />
            </div>

            <select
              value={selectedUtility}
              onChange={e => setSelectedUtility(e.target.value)}
              className='rounded-lg border border-grey-300 px-3 py-2 focus:border-primary-600 focus:ring-2 focus:ring-primary-600'
            >
              {utilityTypes.map(({ key, name }) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className='mt-6 rounded-lg border border-primary-200 bg-primary-50 p-4'>
          <div className='flex items-start gap-3'>
            <Eye className='mt-0.5 h-5 w-5 text-primary-600' />
            <div>
              <h3 className='mb-1 font-semibold text-primary-800'>
                {utilityTypes.find(t => t.key === selectedUtility)?.name}{' '}
                Utility Preview
              </h3>
              <p className='paragraph-sm text-primary-700'>
                {utilityTypes.find(t => t.key === selectedUtility)?.description}
                . Each color shows how it looks with the selected utility type.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Color Palettes */}
      <div className='space-y-8'>
        {Object.entries(filteredColors).map(([colorKey, colors]) => (
          <ColorPalette
            key={colorKey}
            title={`${colorKey.charAt(0).toUpperCase() + colorKey.slice(1)} Colors`}
            colors={colors}
            colorKey={colorKey}
            selectedUtility={selectedUtility}
          />
        ))}

        {Object.keys(filteredColors).length === 0 && searchTerm && (
          <div className='py-12 text-center'>
            <Search className='mx-auto mb-4 h-12 w-12 text-grey-400' />
            <h3 className='mb-2 paragraph-lg font-medium text-grey-900'>
              No colors found
            </h3>
            <p className='text-grey-600'>Try adjusting your search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
