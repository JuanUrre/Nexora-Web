import type { GlobalConfig } from 'payload'
import { revalidateTag } from 'next/cache'

const isAdmin = ({ req }: { req: { user?: { collection?: string } | null } }) =>
  req.user?.collection === 'admins'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configuración del sitio',
  admin: { group: 'Configuración' },
  access: { read: () => true, update: isAdmin },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag('site-settings', 'max')
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'brand',
      type: 'group',
      fields: [
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'favicon', type: 'upload', relationTo: 'media' },
        {
          name: 'primaryColor',
          type: 'text',
          defaultValue: '#175BB8',
          validate: (value: unknown) =>
            value == null ||
            (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value))
              ? true
              : 'Usa un color hexadecimal de seis dígitos.',
        },
        {
          name: 'secondaryColor',
          type: 'text',
          defaultValue: '#071022',
          validate: (value: unknown) =>
            value == null ||
            (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value))
              ? true
              : 'Usa un color hexadecimal de seis dígitos.',
        },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'whatsapp',
          type: 'text',
          maxLength: 30,
          validate: (value: unknown) =>
            value == null || value === '' ||
            (typeof value === 'string' && /^[+\d\s().-]{7,30}$/.test(value))
              ? true
              : 'Ingresa un número de teléfono válido.',
        },
        { name: 'email', type: 'email' },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'network', type: 'text', required: true, maxLength: 40 },
        {
          name: 'url',
          type: 'text',
          required: true,
          maxLength: 300,
          validate: (value: unknown) =>
            typeof value === 'string' && /^https:\/\/[^\s]+$/i.test(value)
              ? true
              : 'Usa una dirección HTTPS válida.',
        },
      ],
    },
    {
      name: 'business',
      type: 'group',
      fields: [
        { name: 'name', type: 'text', maxLength: 120 },
        { name: 'description', type: 'textarea', maxLength: 800 },
        { name: 'address', type: 'textarea', maxLength: 300 },
      ],
    },
    {
      name: 'navigation',
      type: 'array',
      admin: { description: 'Enlaces principales visibles en la navegación.' },
      fields: [
        { name: 'label', type: 'text', required: true, maxLength: 60 },
        {
          name: 'url',
          type: 'text',
          required: true,
          maxLength: 240,
          validate: (value: unknown) =>
            typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
              ? true
              : 'Usa una ruta interna que empiece con /.',
        },
        { name: 'visible', type: 'checkbox', defaultValue: true },
        { name: 'sortOrder', type: 'number', defaultValue: 0 },
      ],
    },
  ],
}
