'use client'

import { useMemo, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import type { CatalogProduct } from '@/lib/catalog'

type StoreCategory = { id: number; slug: string; name: string }

export default function ShopExperience({
  products,
  categories: storeCategories,
  initialQuery = '',
}: {
  products: CatalogProduct[]
  categories: StoreCategory[]
  initialQuery?: string
}) {
  const categories = [
    'Todos',
    ...storeCategories.map((item) => item.name),
  ]
  const [category, setCategory] = useState('Todos')
  const [query, setQuery] = useState(initialQuery)
  const [sort, setSort] = useState('featured')

  const visible = useMemo(() => {
    const result = products.filter(
      (product) =>
        (category === 'Todos' ||
          storeCategories.some(
            (item) => item.name === category && item.slug === product.category,
          )) &&
        `${product.name} ${product.brand}`.toLowerCase().includes(query.toLowerCase()),
    )
    return [...result].sort((a, b) =>
      sort === 'price-low'
        ? a.price - b.price
        : sort === 'price-high'
          ? b.price - a.price
          : Number(b.featured) - Number(a.featured),
    )
  }, [products, category, query, sort])

  return (
    <main className="min-h-screen bg-white px-6 pb-24 pt-32">
      <div className="mx-auto max-w-7xl">
        <span className="eyebrow">Tienda Nexora</span>
        <h1 className="mt-3 max-w-4xl text-[clamp(3rem,7vw,6.6rem)] font-black leading-[.92] tracking-[-.06em]">
          Encuentra tu próxima gran tecnología.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-7 text-slate-500">
          Catálogo demostrativo administrable, con precios expresados en pesos colombianos.
        </p>
        <div className="sticky top-16 z-20 mt-12 flex flex-col gap-3 rounded-2xl border border-black/5 bg-white/90 p-3 shadow-xl backdrop-blur-xl md:flex-row md:items-center">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por producto o marca"
            className="min-w-0 flex-1 rounded-xl bg-slate-100 px-4 py-3 text-sm outline-none ring-blue-500 focus:ring-2"
          />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="rounded-xl bg-slate-100 px-4 py-3 text-sm outline-none"
          >
            <option value="featured">Destacados</option>
            <option value="price-low">Menor precio</option>
            <option value="price-high">Mayor precio</option>
          </select>
        </div>
        <div className="hide-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${category === item ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {!visible.length && (
          <div className="mt-10 rounded-[32px] bg-slate-50 p-12 text-center">
            <h2 className="text-2xl font-bold">No encontramos coincidencias.</h2>
            <button
              onClick={() => {
                setQuery('')
                setCategory('Todos')
              }}
              className="mt-5 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
