import type { Block } from 'payload'
import { enhancedLexical } from '@/fields/enhancedLexical'

export const CallToAction: Block = {
  slug: 'cta',
  interfaceName: 'CallToActionBlock',
  fields: [
    {
      name: 'content',
      type: 'richText',
      required: true,
      editor: enhancedLexical,
      label: 'Content',
    },
  ],
}
