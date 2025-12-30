import {
  CreateCollectionAuthentication,
  DeleteCollectionAuthentication,
  UpdateCollectionAuthentication,
} from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { populateCreatedBy } from '@/hooks/populateCreatedBy'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { CollectionConfig, slugField } from 'payload'
import { isAdminOrEditorCanPublish } from '../Pages/hooks/revalidatePage'
import { revalidateBlog, revalidateDelete } from './hooks/revalidateBlog'
import { TextAnimation } from '@/blocks/TextAnimation/config'

export const Blogs: CollectionConfig<'blogs'> = {
  slug: 'blogs',
  trash: true,
  access: {
    create: CreateCollectionAuthentication,
    delete: DeleteCollectionAuthentication,
    read: authenticatedOrPublished,
    update: UpdateCollectionAuthentication,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    // group: 'Content',
    // hidden: () => true,
    useAsTitle: 'title',
    description: 'Manage all website blog posts here.',
    defaultColumns: ['title', 'status', 'updatedAt'],
    enableRichTextLink: true,
    enableRichTextRelationship: true,
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'blogs',
        req,
      }),
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug as string,
          collection: 'blogs',
          req,
        }),
    },
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [TextAnimation],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
        description: 'User who created this document',
        readOnly: true,
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidateBlog],
    beforeChange: [populatePublishedAt, populateCreatedBy, isAdminOrEditorCanPublish],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
