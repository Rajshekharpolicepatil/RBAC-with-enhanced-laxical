import { Block } from 'payload'

export const TextAnimation: Block = {
  slug: 'textAnimation',
  interfaceName: 'TextAnimationProps',
  fields: [
    {
      name: 'animations',
      type: 'array',
      label: 'AnimationS',
      fields: [{ name: 'animations', type: 'text', label: 'Animation Type' }],
    },
  ],
}
