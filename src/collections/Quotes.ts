import type { Access, CollectionConfig, FieldAccess } from 'payload'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'
const isAdminField: FieldAccess = ({ req }) => req.user?.collection === 'admins'

export const Quotes: CollectionConfig = {
  slug: 'quotes',
  admin: {
    useAsTitle: 'contactName',
    group: 'Nexora Business',
    defaultColumns: ['contactName', 'company', 'email', 'status', 'createdAt'],
  },
  access: { create: () => true, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'contactName', type: 'text', required: true, maxLength: 120 },
    { name: 'company', type: 'text', maxLength: 160 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true, maxLength: 40 },
    { name: 'solution', type: 'text', required: true, maxLength: 140 },
    { name: 'message', type: 'textarea', required: true, maxLength: 2400 },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'received',
      options: [
        { label: 'Recibida', value: 'received' },
        { label: 'En revisión', value: 'review' },
        { label: 'Contactada', value: 'contacted' },
        { label: 'Cerrada', value: 'closed' },
      ],
      access: { create: () => false, update: isAdminField },
    },
    { name: 'internalNotes', type: 'textarea', access: { read: isAdminField } },
  ],
}
