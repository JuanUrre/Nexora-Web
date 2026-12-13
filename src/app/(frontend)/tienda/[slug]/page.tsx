import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CategoryExperience from '@/components/CategoryExperience'
import { getProducts } from '@/lib/catalog'
import { getCategoryTree } from '@/lib/storefront'
import type { CategoryNavigation } from '@/lib/storefront'

function flattenCategories(categories: CategoryNavigation[]): CategoryNavigation[] {
  return categories.flatMap((category) => [category, ...flattenCategories(category.children)])
}

async function findCategory(slug: string) {
  const categories = await getCategoryTree()
  return flattenCategories(categories).find((category) => category.slug === slug) ?? null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = await findCategory(slug)
  return category
    ? {
        title: `${category.name} | Nexora Store`,
        description: category.description || category.tagline || `Explora ${category.name} en Nexora Store.`,
      }
    : {}
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [category, products] = await Promise.all([findCategory(slug), getProducts()])
  if (!category) notFound()
  return (
    <CategoryExperience
      category={category}
      products={products.filter((product) => product.category === category.slug)}
    />
  )
}
