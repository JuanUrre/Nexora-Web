import type { Access, CollectionConfig, FieldAccess } from 'payload'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'
const isAdminField: FieldAccess = ({ req }) => req.user?.collection === 'admins'

export const ServiceRequests: CollectionConfig = {
  slug: 'service-requests',
  admin: {
    useAsTitle: 'requestNumber',
    group: 'Operaciones',
    defaultColumns: ['requestNumber', 'fullName', 'deviceType', 'service', 'status', 'createdAt'],
  },
  access: {
    create: () => true,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'requestNumber',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', readOnly: true },
      hooks: {
        beforeValidate: [
          ({ value }) =>
            value ??
            `NX-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
        ],
      },
      access: {
        create: () => false,
        update: () => false,
      },
    },
    { name: 'fullName', type: 'text', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'deviceType', type: 'text', required: true },
    { name: 'brandModel', type: 'text' },
    { name: 'service', type: 'text', required: true },
    { name: 'problemDescription', type: 'textarea', required: true },
    {
      name: 'attentionMode',
      type: 'select',
      required: true,
      options: ['En tienda', 'A domicilio', 'Soporte remoto'],
    },
    { name: 'preferredDate', type: 'date' },
    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'received',
      required: true,
      options: [
        { label: 'Solicitud recibida', value: 'received' },
        { label: 'Equipo en diagnóstico', value: 'diagnosis' },
        { label: 'Pendiente de aprobación', value: 'approval' },
        { label: 'En reparación', value: 'repair' },
        { label: 'Listo para entrega', value: 'ready' },
        { label: 'Servicio finalizado', value: 'completed' },
      ],
      admin: { position: 'sidebar' },
      access: {
        create: () => false,
        update: isAdminField,
      },
    },
    { name: 'internalNotes', type: 'textarea', access: { read: isAdminField } },
  ],
}
