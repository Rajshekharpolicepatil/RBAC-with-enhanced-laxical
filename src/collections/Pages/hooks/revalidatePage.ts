import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionAfterDeleteHook,
  type CollectionBeforeChangeHook,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = doc.slug === 'home' ? '/' : `/${doc.slug}`

      payload.logger.info(`Revalidating page at path: ${path}`)

      revalidatePath(path)
      revalidateTag('pages-sitemap')
    }

    // If the page was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      const oldPath = previousDoc.slug === 'home' ? '/' : `/${previousDoc.slug}`

      payload.logger.info(`Revalidating old page at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('pages-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = doc?.slug === 'home' ? '/' : `/${doc?.slug}`
    revalidatePath(path)
    revalidateTag('pages-sitemap')
  }

  return doc
}

export const isAdminOrEditorCanPublish: CollectionBeforeChangeHook = ({
  req: { user },
  data,
  originalDoc,
}) => {
  if (!user) {
    return data
  }

  if (user.roles.includes('admin') || user.roles.includes('editor')) {
    return data
  }

  const incomingStatus = data._status
  const existingStatus = originalDoc?._status

  if (incomingStatus === 'published') {
    throw new APIError(
      'You do not have permission to publish documents. Only Admin and Editor roles can publish.',
      403,
    )
  }

  if (existingStatus === 'published') {
    return {
      ...data,
      _status: 'published',
    }
  }
  if (incomingStatus === 'published' && existingStatus !== 'published') {
    throw new APIError(
      'You do not have permission to publish documents. Only Admin and Editor roles can publish.',
      403,
    )
  }

  return data
}
