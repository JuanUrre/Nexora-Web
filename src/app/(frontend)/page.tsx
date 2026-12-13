import HomeExperience from '@/components/HomeExperience'
import { getProducts } from '@/lib/catalog'
import { getCategoryTree } from '@/lib/storefront'

export default async function HomePage() {
  const [products, categories] = await Promise.all([getProducts(), getCategoryTree()])
  return <HomeExperience products={products} categories={categories} />
}
