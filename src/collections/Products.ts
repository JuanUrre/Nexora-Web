import type { Access, CollectionConfig } from 'payload'
import { revalidateDeletedProduct, revalidateProduct } from '@/hooks/revalidateProducts'

const publishedOrAdmin: Access = ({ req }) =>
  req.user?.collection === 'admins'
    ? true
    : {
        _status: {
          equals: 'published',
        },
      }

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    group: 'Catálogo',
    defaultColumns: ['name', 'sku', 'category', 'price', 'availability'],
  },
  access: {
    read: publishedOrAdmin,
    create: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  orderable: true,
  versions: {
    drafts: true,
  },
  hooks: {
    afterChange: [revalidateProduct],
    afterDelete: [revalidateDeletedProduct],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    { name: 'sku', type: 'text', required: true, unique: true, index: true },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      admin: { position: 'sidebar' },
    },
    { name: 'brand', type: 'text', defaultValue: 'Nexora Select' },
    { name: 'tagline', type: 'text' },
    { name: 'description', type: 'textarea', required: true },
    { name: 'price', type: 'number', required: true, min: 0 },
    { name: 'previousPrice', type: 'number', min: 0 },
    {
      name: 'availability',
      type: 'select',
      defaultValue: 'available',
      required: true,
      options: [
        { label: 'Disponible', value: 'available' },
        { label: 'Últimas unidades', value: 'low-stock' },
        { label: 'Próximamente', value: 'coming-soon' },
        { label: 'Agotado', value: 'out-of-stock' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'stock', type: 'number', min: 0, defaultValue: 0 },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'visualTheme',
      type: 'select',
      defaultValue: 'light',
      options: [
        { label: 'Claro', value: 'light' },
        { label: 'Oscuro', value: 'dark' },
        { label: 'Azul', value: 'blue' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'mainImage', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'gallery',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'colors',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'hex', type: 'text', required: true },
      ],
    },
    {
      name: 'models',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      name: 'highlights',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
      ],
    },
    {
      name: 'specifications',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    { name: 'warrantyNote', type: 'textarea' },
  ],
}
