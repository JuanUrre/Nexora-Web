import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

function invalidateCategories(context: Record<string, unknown>) {
  if (context.skipCacheRevalidation === true) return
  revalidateTag('categories', 'max')
  revalidateTag('products', 'max')
}

export const revalidateCategory: CollectionAfterChangeHook = ({ doc, context }) => {
  invalidateCategories(context)
  return doc
}

export const revalidateDeletedCategory: CollectionAfterDeleteHook = ({ doc, context }) => {
  invalidateCategories(context)
  return doc
}
