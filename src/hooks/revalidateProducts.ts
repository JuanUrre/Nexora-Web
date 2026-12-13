import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

const invalidate = (slug?: string | null) => {
  revalidateTag('products', 'max')
  if (slug) revalidateTag(`product:${slug}`, 'max')
}

export const revalidateProduct: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  invalidate(doc?.slug)
  if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
    invalidate(previousDoc.slug)
  }
  return doc
}

export const revalidateDeletedProduct: CollectionAfterDeleteHook = ({ doc }) => {
  invalidate(doc?.slug)
  return doc
}
