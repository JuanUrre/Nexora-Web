import type { Access, CollectionBeforeChangeHook, CollectionConfig, Where } from 'payload'
import { revalidateDeletedCategory, revalidateCategory } from '@/hooks/revalidateCategories'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'
const visibleCategory: Where = { visible: { equals: true } }
const activeCategory: Where = { status: { equals: 'active' } }
const readCategories: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return { and: [visibleCategory, activeCategory] }
}

function relationshipID(value: unknown): number | string | null {
  if (typeof value === 'number' || typeof value === 'string') return value
  if (value && typeof value === 'object' && 'id' in value) {
    const id = (value as { id?: unknown }).id
    if (typeof id === 'number' || typeof id === 'string') return id
  }
  return null
}

const preventCircularParent: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  req,
}) => {
  const proposedParent =
    data.parent !== undefined ? data.parent : (originalDoc?.parent as unknown)
  let parentID = relationshipID(proposedParent)
  const categoryID = originalDoc?.id
  const visited = new Set<string>()

  while (parentID !== null) {
    const key = String(parentID)
    if ((categoryID !== undefined && key === String(categoryID)) || visited.has(key)) {
      throw new Error('La categoría padre produciría una relación circular.')
    }

    visited.add(key)
    const parent = await req.payload.findByID({
      collection: 'categories',
      id: parentID,
      depth: 0,
      overrideAccess: true,
      req,
    })
    parentID = relationshipID(parent.parent)
  }

  return data
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    group: 'Catálogo',
    defaultColumns: ['name', 'parent', 'slug', 'visible', 'status', 'sortOrder'],
  },
  access: {
    read: readCategories,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  orderable: true,
  hooks: {
    beforeChange: [preventCircularParent],
    afterChange: [revalidateCategory],
    afterDelete: [revalidateDeletedCategory],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'slug', type: 'slug', useAsSlug: 'name', required: true, unique: true, index: true },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      admin: { position: 'sidebar', description: 'Categoría superior; déjalo vacío para una raíz.' },
    },
    { name: 'description', type: 'textarea', maxLength: 1200 },
    { name: 'tagline', type: 'text', maxLength: 180 },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'banner', type: 'upload', relationTo: 'media' },
    {
      name: 'ambientColor',
      type: 'text',
      admin: { description: 'Color hexadecimal para la ambientación visual, por ejemplo #102A5E.' },
      validate: (value: unknown) =>
        value == null ||
        (typeof value === 'string' &&
          (value === '' || /^#[0-9a-fA-F]{6}$/.test(value)))
          ? true
          : 'Usa un color hexadecimal de seis dígitos.',
    },
    { name: 'sortOrder', type: 'number', defaultValue: 0, index: true },
    { name: 'visible', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      required: true,
      options: [
        { label: 'Activa', value: 'active' },
        { label: 'Inactiva', value: 'inactive' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}
