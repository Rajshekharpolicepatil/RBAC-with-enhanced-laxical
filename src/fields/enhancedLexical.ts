import type { TextFieldSingleValidation } from 'payload'
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  StrikethroughFeature,
  SubscriptFeature,
  SuperscriptFeature,
  InlineCodeFeature,
  ParagraphFeature,
  HeadingFeature,
  AlignFeature,
  IndentFeature,
  UnorderedListFeature,
  OrderedListFeature,
  LinkFeature,
  BlockquoteFeature,
  HorizontalRuleFeature,
  UploadFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  type LinkFields,
} from '@payloadcms/richtext-lexical'
import { FontColorFeature } from './fontColorFeature/feature.server'
import { FontWeightFeature } from './fontWeightFeature/feature.server'
import { TextTransformFeature } from './textTransformFeature/feature.server'

export const enhancedLexical = lexicalEditor({
  features: [
    // Core paragraph
    ParagraphFeature(),

    // Basic text formatting
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),

    // Advanced text formatting
    StrikethroughFeature(),
    SubscriptFeature(),
    SuperscriptFeature(),
    InlineCodeFeature(),

    // Heading structure
    HeadingFeature({
      enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    }),

    // Text alignment and indentation
    AlignFeature(),
    IndentFeature(),

    // Lists
    UnorderedListFeature(),
    OrderedListFeature(),

    // Link feature with custom URL validation
    LinkFeature({
      enabledCollections: ['pages'],
      fields: ({ defaultFields }) => {
        const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
          if ('name' in field && field.name === 'url') return false
          return true
        })

        return [
          ...defaultFieldsWithoutUrl,
          {
            name: 'url',
            type: 'text',
            admin: {
              condition: (_data, siblingData) => siblingData?.linkType !== 'internal',
            },
            label: ({ t }) => t('fields:enterURL'),
            required: true,
            validate: ((value, options) => {
              if ((options?.siblingData as LinkFields)?.linkType === 'internal') {
                return true // no validation needed, as no url should exist for internal links
              }
              return value ? true : 'URL is required'
            }) as TextFieldSingleValidation,
          },
        ]
      },
    }),

    //Colors
    FontColorFeature(),
    FontWeightFeature(),
    TextTransformFeature(),

    // Block-level features
    BlockquoteFeature(),
    HorizontalRuleFeature(),

    // Media upload for inline images
    UploadFeature({
      collections: {
        media: {
          fields: [
            {
              name: 'caption',
              type: 'text',
              label: 'Caption',
            },
            {
              name: 'alignment',
              type: 'radio',
              label: 'Alignment',
              defaultValue: 'center',
              options: [
                { label: 'Left', value: 'left' },
                { label: 'Center', value: 'center' },
                { label: 'Right', value: 'right' },
              ],
            },
          ],
        },
      },
    }),

    // Toolbar configurations
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})
