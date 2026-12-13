import { notFound } from 'next/navigation'
import ProductExperience from '@/components/ProductExperience'
import { getProduct, getProducts } from '@/lib/catalog'

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) return {}
  return {
    title: `${product.name} | Nexora`,
    description: product.tagline,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [product, products] = await Promise.all([getProduct(slug), getProducts()])
  if (!product) notFound()
  const related = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 3)
  return <ProductExperience product={product} related={related} />
}
