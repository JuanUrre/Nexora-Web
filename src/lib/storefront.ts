import { unstable_cache } from 'next/cache'
import type { Category, Media, Service, BusinessSolution, SiteSetting } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'

export type CategoryNavigation = {
  id: number
  name: string
  slug: string
  description: string
  tagline: string
  image: string
  banner: string
  ambientColor: string
  sortOrder: number
  parentId: number | null
  children: CategoryNavigation[]
}

export type StorefrontService = Pick<Service, 'id' | 'title' | 'slug' | 'summary'> & {
  description: string
  benefits: string[]
  image: string
}

export type StorefrontSolution = Pick<
  BusinessSolution,
  'id' | 'title' | 'slug' | 'summary'
> & {
  description: string
  benefits: string[]
  image: string
}

export type StorefrontNavigationLink = {
  label: string
  url: string
}

function mediaURL(media: number | null | Media | undefined): string {
  return media && typeof media === 'object' ? (media.url ?? '') : ''
}

function relationshipID(value: number | null | Category | undefined): number | null {
  return value && typeof value === 'object' ? value.id : value ?? null
}

export const getCategoryTree = unstable_cache(
  async (): Promise<CategoryNavigation[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'categories',
      overrideAccess: false,
      depth: 1,
      limit: 500,
      pagination: false,
      sort: 'sortOrder',
      where: {
        and: [{ visible: { equals: true } }, { status: { equals: 'active' } }],
      },
    })

    const nodes = result.docs.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description ?? '',
      tagline: category.tagline ?? '',
      image: mediaURL(category.image),
      banner: mediaURL(category.banner),
      ambientColor: category.ambientColor ?? '#071022',
      sortOrder: category.sortOrder ?? 0,
      parentId: relationshipID(category.parent),
      children: [] as CategoryNavigation[],
    }))
    const byID = new Map(nodes.map((node) => [node.id, node]))
    const roots: CategoryNavigation[] = []

    for (const node of nodes) {
      const parent = node.parentId === node.id ? undefined : byID.get(node.parentId ?? -1)
      if (parent) parent.children.push(node)
      else roots.push(node)
    }

    const sortNodes = (items: CategoryNavigation[]) => {
      items.sort(
        (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, 'es'),
      )
      items.forEach((item) => sortNodes(item.children))
    }
    sortNodes(roots)
    return roots
  },
  ['nexora-category-tree-v3'],
  { tags: ['categories'] },
)

export const getVisibleCategories = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'categories',
      overrideAccess: false,
      depth: 1,
      limit: 500,
      pagination: false,
      sort: 'sortOrder',
      where: {
        and: [{ visible: { equals: true } }, { status: { equals: 'active' } }],
      },
    })
    return result.docs.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      parentId: relationshipID(category.parent),
      image: mediaURL(category.image),
      banner: mediaURL(category.banner),
      tagline: category.tagline ?? '',
      description: category.description ?? '',
      ambientColor: category.ambientColor ?? '#071022',
      sortOrder: category.sortOrder ?? 0,
    }))
  },
  ['nexora-visible-categories-v3'],
  { tags: ['categories'] },
)

export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSetting> => {
    const payload = await getPayloadClient()
    return payload.findGlobal({
      slug: 'site-settings',
      overrideAccess: false,
      depth: 1,
    })
  },
  ['nexora-site-settings-v1'],
  { tags: ['site-settings'] },
)

export const getStorefrontServices = unstable_cache(
  async (): Promise<StorefrontService[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'services',
      overrideAccess: false,
      depth: 1,
      limit: 200,
      pagination: false,
      sort: 'sortOrder',
    })
    return result.docs.map((service) => ({
      id: service.id,
      title: service.title,
      slug: service.slug,
      summary: service.summary ?? '',
      description: service.description ?? '',
      benefits: (service.benefits ?? []).map((item) => item.benefit),
      image: mediaURL(service.image),
    }))
  },
  ['nexora-services-v2'],
  { tags: ['services'] },
)

export const getBusinessSolutions = unstable_cache(
  async (): Promise<StorefrontSolution[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'business-solutions',
      overrideAccess: false,
      depth: 1,
      limit: 200,
      pagination: false,
      sort: 'sortOrder',
    })
    return result.docs.map((solution) => ({
      id: solution.id,
      title: solution.title,
      slug: solution.slug,
      summary: solution.summary ?? '',
      description: solution.description ?? '',
      benefits: (solution.benefits ?? []).map((item) => item.benefit),
      image: mediaURL(solution.image),
    }))
  },
  ['nexora-business-solutions-v2'],
  { tags: ['business-solutions'] },
)

export function getNavigationLinks(settings: SiteSetting): StorefrontNavigationLink[] {
  if (settings.navigation !== undefined && settings.navigation !== null) {
    return settings.navigation
      .filter((item) => item.visible && item.label.trim() && item.url.startsWith('/'))
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      .map(({ label, url }) => ({ label, url }))
  }

  return [
        { label: 'Inicio', url: '/' },
        { label: 'Tienda', url: '/tienda' },
        { label: 'Servicios técnicos', url: '/soporte' },
        { label: 'Soluciones empresariales', url: '/soluciones-empresariales' },
        { label: 'Nosotros', url: '/nosotros' },
        { label: 'Contacto', url: '/contacto' },
  ]
}

export function getMediaURL(media: number | null | Media | undefined): string {
  return mediaURL(media)
}
