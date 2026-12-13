import type { Access, CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const BusinessSolutions: CollectionConfig = {
  slug: 'business-solutions',
  admin: {
    useAsTitle: 'title',
    group: 'Nexora Business',
    defaultColumns: ['title', 'slug', 'visible', 'sortOrder'],
  },
  access: {
    read: ({ req }) => req.user?.collection === 'admins' || { visible: { equals: true } },
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      ({ doc, context }) => {
        if (context.skipCacheRevalidation !== true) revalidateTag('business-solutions', 'max')
        return doc
      },
    ],
    afterDelete: [
      ({ doc, context }) => {
        if (context.skipCacheRevalidation !== true) revalidateTag('business-solutions', 'max')
        return doc
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 140 },
    { name: 'slug', type: 'slug', useAsSlug: 'title', required: true, unique: true, index: true },
    { name: 'summary', type: 'textarea', maxLength: 360 },
    { name: 'description', type: 'textarea', maxLength: 3000 },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'benefits',
      type: 'array',
      fields: [{ name: 'benefit', type: 'text', required: true, maxLength: 180 }],
    },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
    { name: 'visible', type: 'checkbox', defaultValue: true },
  ],
}
