import type { Access, CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Banners: CollectionConfig = {
  slug: 'banners',
  admin: { useAsTitle: 'title', group: 'Contenido', defaultColumns: ['title', 'placement', 'visible'] },
  access: {
    read: ({ req }) => req.user?.collection === 'admins' || { visible: { equals: true } },
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag('banners', 'max')
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag('banners', 'max')
        return doc
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 140 },
    { name: 'eyebrow', type: 'text', maxLength: 100 },
    { name: 'tagline', type: 'text', maxLength: 180 },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'link', type: 'text', maxLength: 300 },
    {
      name: 'placement',
      type: 'select',
      required: true,
      options: [
        { label: 'Inicio', value: 'home' },
        { label: 'Tienda', value: 'store' },
        { label: 'Categoría', value: 'category' },
      ],
    },
    { name: 'visible', type: 'checkbox', defaultValue: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
