import ShopExperience from '@/components/ShopExperience'
import { getProducts } from '@/lib/catalog'
import { getVisibleCategories } from '@/lib/storefront'

export const metadata = {
  title: 'Tienda | Nexora',
  description: 'Catálogo premium de tecnología Nexora con precios en pesos colombianos.',
}

export default async function StorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const [{ q }, products, categories] = await Promise.all([
    searchParams,
    getProducts(),
    getVisibleCategories(),
  ])
  return <ShopExperience products={products} categories={categories} initialQuery={q ?? ''} />
}
