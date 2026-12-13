'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import type { CategoryNavigation } from '@/lib/storefront'
import type { CatalogProduct } from '@/lib/catalog'

export default function CategoryExperience({
  category,
  products,
}: {
  category: CategoryNavigation
  products: CatalogProduct[]
}) {
  const [query, setQuery] = useState('')
  const visibleProducts = useMemo(
    () =>
      products.filter((product) =>
        `${product.name} ${product.brand} ${product.tagline}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [products, query],
  )

  return (
    <main className="bg-white pt-14">
      <section
        className="relative isolate flex min-h-[65svh] items-end overflow-hidden bg-[#071022] px-6 pb-16 pt-28 text-white md:min-h-[78svh] md:items-center md:py-28"
        style={{ backgroundColor: category.ambientColor }}
      >
        {category.banner || category.image ? (
          <Image
            src={category.banner || category.image}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover"
          />
        ) : null}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/20" />
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex items-center gap-2 text-xs text-white/65">
            <Link href="/tienda" className="hover:text-white">Tienda</Link>
            <span aria-hidden>/</span>
            <span>{category.name}</span>
          </div>
          <p className="eyebrow mt-8 text-blue-200">Nexora Store</p>
          <h1 className="mt-4 max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)] font-black leading-[.9] tracking-[-.065em]">
            {category.name}
          </h1>
          {category.tagline && (
            <p className="mt-6 max-w-2xl text-xl leading-8 text-white/85 md:text-2xl">
              {category.tagline}
            </p>
          )}
          {category.description && (
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
              {category.description}
            </p>
          )}
        </div>
      </section>

      {category.children.length > 0 && (
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow">Explora la categoría</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {category.children.map((child) => (
                <Link
                  key={child.id}
                  href={`/tienda/${child.slug}`}
                  className="group rounded-2xl border border-black/5 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                >
                  <span className="text-xl font-semibold">{child.name}</span>
                  <span className="mt-4 block text-sm text-blue-600 transition group-hover:translate-x-1">
                    Explorar categoría <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#f5f7fa] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Selección disponible</p>
              <h2 className="section-title">Descubre {category.name.toLowerCase()}.</h2>
            </div>
            <label className="w-full max-w-sm">
              <span className="sr-only">Buscar productos en {category.name}</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar por producto o marca"
                className="w-full rounded-full border border-black/10 bg-white px-5 py-3 text-sm outline-none transition focus:border-blue-500"
              />
            </label>
          </div>
          {visibleProducts.length ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h3 className="text-xl font-semibold">
                {products.length ? 'No encontramos coincidencias.' : 'Pronto habrá productos en esta categoría.'}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Los productos visibles se administran desde el panel de Nexora.
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-5 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
                >
                  Limpiar búsqueda
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
