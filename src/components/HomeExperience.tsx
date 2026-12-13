'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import type { CatalogProduct } from '@/lib/catalog'
import type { CategoryNavigation } from '@/lib/storefront'

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export default function HomeExperience({
  products,
  categories,
}: {
  products: CatalogProduct[]
  categories: CategoryNavigation[]
}) {
  const [scroll, setScroll] = useState(0)
  useEffect(() => {
    const update = () => setScroll(window.scrollY)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <main className="overflow-hidden pt-14">
      <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#030713] text-white md:items-center">
        <Image
          src="/nexora/demo-tech-showcase.png"
          alt="Selección premium de tecnología Nexora"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-80"
          style={{
            transform: `scale(${1 + Math.min(scroll, 700) / 6000}) translateY(${Math.min(scroll, 500) * 0.04}px)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,7,19,.93)_0%,rgba(3,7,19,.48)_45%,rgba(3,7,19,.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#030713] to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:pb-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-xl">
            <span className="size-1.5 rounded-full bg-blue-400 shadow-[0_0_16px_#60a5fa]" /> NEXORA
            — Tecnología sin límites
          </div>
          <h1 className="max-w-4xl text-[clamp(3.4rem,8vw,8.8rem)] font-black leading-[.86] tracking-[-.065em]">
            La tecnología,
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
              a otro nivel.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-slate-300 md:text-xl">
            Descubre productos extraordinarios y soluciones tecnológicas diseñadas para transformar
            tu día a día.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tienda"
              className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:scale-105"
            >
              Explorar productos
            </Link>
            <Link
              href="/soporte"
              className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold backdrop-blur transition hover:bg-white/20"
            >
              Descubrir servicios
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Selección Nexora</span>
              <h2 className="section-title max-w-3xl">Tecnología elegida para hacer más.</h2>
            </div>
            <Link href="/tienda" className="text-sm font-bold text-blue-600">
              Ver todo el catálogo →
            </Link>
          </div>
          {products.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {products.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyCatalog />
          )}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#071022] px-6 py-24 text-white">
        <Image
          src="/nexora/demo-tech-operations.png"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071022] via-[#071022]/90 to-[#071022]/50" />
        <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <span className="eyebrow text-blue-300">Nexora Business</span>
            <h2 className="mt-4 max-w-4xl text-4xl font-black tracking-[-.05em] md:text-6xl">
              Tecnología que acompaña a las organizaciones.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-slate-300">
              Infraestructura, soporte y soluciones digitales para empresas, comercios e
              instituciones.
            </p>
          </div>
          <Link
            href="/soluciones-empresariales"
            className="w-fit rounded-full bg-white px-6 py-4 text-sm font-bold text-slate-950"
          >
            Explorar Nexora Business
          </Link>
        </div>
      </section>

      <section className="bg-[#050914] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow text-blue-300">Nexora Store</span>
          <h2 className="mt-4 max-w-4xl text-4xl font-black tracking-[-.05em] md:text-6xl">
            Explora categorías creadas para ti.
          </h2>
          {categories.length ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/tienda/${category.slug}`}
                  className="group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-[32px] bg-slate-900 p-7"
                  style={{ backgroundColor: category.ambientColor }}
                >
                  {category.image && (
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 90vw, 33vw"
                      className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="text-2xl font-bold">{category.name}</span>
                  {category.tagline && (
                    <span className="mt-2 text-sm text-white/75">{category.tagline}</span>
                  )}
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-white/10 p-8 text-sm text-slate-300">
              Las categorías aparecerán aquí al publicarlas desde el administrador.
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/soporte"
              className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Nexora Tech Support
            </Link>
            <Link
              href="/soluciones-empresariales"
              className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Nexora Business
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#eef3f8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <span className="eyebrow">Lo nuevo</span>
          <h2 className="section-title">Descubre antes. Disfruta primero.</h2>
        </div>
        <div className="hide-scrollbar mt-10 flex snap-x gap-5 overflow-x-auto px-[max(1.5rem,calc((100vw-80rem)/2))] pb-6">
          {[
            ['Nuevos lanzamientos', '/nexora/demo-tech-accessories.png'],
            ['Promociones seleccionadas', '/nexora/demo-tech-collage.png'],
            ['Tecnología para regalar', '/nexora/demo-tech-workstation.png'],
            ['Instalación profesional', '/nexora/demo-tech-repair.png'],
            ['Tecnología para empresas', '/nexora/demo-tech-collaboration.png'],
          ].map(([title, image], index) => (
            <article
              key={title}
              className="group relative isolate flex min-h-[380px] min-w-[82vw] snap-center flex-col justify-between overflow-hidden rounded-[32px] bg-slate-950 p-8 text-white shadow-sm sm:min-w-[380px]"
            >
              <Image
                src={image}
                alt=""
                fill
                unoptimized
                sizes="(max-width: 640px) 82vw, 380px"
                className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
              <div className="text-xs font-bold uppercase tracking-[.18em] text-blue-200">
                0{index + 1}
              </div>
              <div>
                <h3 className="text-3xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-200">
                  Contenido demostrativo y reemplazable desde la administración de Nexora.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="eyebrow">Experiencia Nexora</span>
          <h2 className="section-title mx-auto max-w-4xl">
            No entregamos sólo tecnología.
            <br />
            Entregamos tranquilidad.
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[32px] bg-slate-200 md:grid-cols-5">
            {[
              ['01', 'Tecnología de calidad'],
              ['02', 'Atención personalizada'],
              ['03', 'Soporte especializado'],
              ['04', 'Compras seguras'],
              ['05', 'Garantía y respaldo'],
            ].map(([n, t]) => (
              <div key={n} className="bg-white p-7 text-left">
                <span className="text-xs font-bold text-blue-600">{n}</span>
                <h3 className="mt-10 text-lg font-bold">{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {products[0] && (
        <section className="bg-blue-600 px-6 py-20 text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.2em] text-blue-200">
                Producto destacado
              </span>
              <h2 className="mt-3 text-4xl font-bold">{products[0].name}</h2>
              <p className="mt-2 text-blue-100">Desde {money.format(products[0].price)}</p>
            </div>
            <Link
              href={`/producto/${products[0].slug}`}
              className="w-fit rounded-full bg-white px-7 py-4 text-sm font-bold text-blue-700"
            >
              Vivir la experiencia
            </Link>
          </div>
        </section>
      )}
    </main>
  )
}

function EmptyCatalog() {
  return (
    <div className="rounded-[32px] border border-dashed border-slate-300 p-12 text-center">
      <h3 className="text-2xl font-bold">El catálogo se está preparando.</h3>
      <p className="mt-2 text-slate-500">
        Los productos aparecerán aquí cuando se publiquen desde Payload.
      </p>
    </div>
  )
}
