export interface WeightOption {
  label: string;
  class: string;
  value: string;
}

export const fontWeights: WeightOption[] = [
  {
    label: 'Regular',
    class: 'font-regular',
    value: '400',
  },
  {
    label: 'Medium',
    class: 'font-medium',
    value: '500',
  },
  {
    label: 'Semibold',
    class: 'font-semibold',
    value: '600',
  },
  {
    label: 'Bold',
    class: 'font-bold',
    value: '700',
  },
  {
    label: 'Extrabold',
    class: 'font-extrabold',
    value: '800',
  },
];

export const getWeightByClass = (
  className: string
): WeightOption | undefined => {
  return fontWeights.find(weight => weight.class === className);
};

export const getWeightByValue = (value: string): WeightOption | undefined => {
  return fontWeights.find(weight => weight.value === value);
};
