import { unstable_cache } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'

export type CatalogProduct = {
  id: string
  name: string
  slug: string
  sku: string
  category: string
  categoryName: string
  brand: string
  tagline: string
  description: string
  price: number
  previousPrice?: number
  availability: string
  featured: boolean
  visualTheme: string
  image: string
  imageAlt: string
  colors: { name: string; hex: string }[]
  models: string[]
  highlights: { title: string; description: string }[]
  specifications: { label: string; value: string }[]
  warrantyNote: string
}

const fallbackImage = '/nexora/hero-placeholder.svg'

function normalizeProduct(product: any): CatalogProduct {
  const category = typeof product.category === 'object' ? product.category : undefined
  const media = typeof product.mainImage === 'object' ? product.mainImage : undefined

  return {
    id: String(product.id),
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    category: category?.slug ?? 'tecnologia',
    categoryName: category?.name ?? 'Tecnología',
    brand: product.brand ?? 'Nexora Select',
    tagline: product.tagline ?? 'Tecnología seleccionada para tu día a día.',
    description: product.description,
    price: product.price,
    previousPrice: product.previousPrice ?? undefined,
    availability: product.availability ?? 'available',
    featured: Boolean(product.featured),
    visualTheme: product.visualTheme ?? 'light',
    image: media?.url ?? fallbackImage,
    imageAlt: media?.alt ?? product.name,
    colors: (product.colors ?? []).map((color: any) => ({
      name: color.name,
      hex: color.hex,
    })),
    models: (product.models ?? []).map((model: any) => model.name),
    highlights: (product.highlights ?? []).map((item: any) => ({
      title: item.title,
      description: item.description ?? '',
    })),
    specifications: (product.specifications ?? []).map((item: any) => ({
      label: item.label,
      value: item.value,
    })),
    warrantyNote:
      product.warrantyNote ??
      'Garantía y respaldo sujetos a las condiciones específicas del producto.',
  }
}

export const getProducts = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'products',
      overrideAccess: false,
      draft: false,
      depth: 2,
      limit: 100,
      sort: '_order',
    })
    return result.docs.map(normalizeProduct)
  },
  ['nexora-products-v2'],
  { tags: ['products'] },
)

export function getProduct(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayloadClient()
      const result = await payload.find({
        collection: 'products',
        overrideAccess: false,
        draft: false,
        depth: 2,
        limit: 1,
        where: { slug: { equals: slug } },
      })
      return result.docs[0] ? normalizeProduct(result.docs[0]) : null
    },
    ['nexora-product', slug],
    { tags: ['products', `product:${slug}`] },
  )()
}
