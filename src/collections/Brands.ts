import type { Access, CollectionConfig } from 'payload'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Brands: CollectionConfig = {
  slug: 'brands',
  admin: { useAsTitle: 'name', group: 'Catálogo', defaultColumns: ['name', 'slug', 'visible'] },
  access: {
    read: ({ req }) => req.user?.collection === 'admins' || { visible: { equals: true } },
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'slug', type: 'slug', useAsSlug: 'name', required: true, unique: true, index: true },
    { name: 'description', type: 'textarea', maxLength: 1000 },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'visible', type: 'checkbox', defaultValue: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
