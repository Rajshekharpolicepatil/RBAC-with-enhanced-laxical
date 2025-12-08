import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import {
  authenticated,
  CreateCollectionAuthentication,
  DeleteCollectionAuthentication,
} from '../access/authenticated'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: CreateCollectionAuthentication,
    delete: DeleteCollectionAuthentication,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
    }),
  ],
}
