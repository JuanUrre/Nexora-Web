'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { CatalogProduct } from '@/lib/catalog'

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export default function ProductExperience({
  product,
  related,
}: {
  product: CatalogProduct
  related: CatalogProduct[]
}) {
  const [color, setColor] = useState(product.colors[0]?.name ?? '')
  const [model, setModel] = useState(product.models[0] ?? '')
  const dark = product.visualTheme === 'dark'

  return (
    <main className={dark ? 'bg-[#03050a] text-white' : 'bg-white text-slate-950'}>
      <div
        className={`sticky top-14 z-30 border-b px-6 py-3 backdrop-blur-xl ${dark ? 'border-white/10 bg-black/70' : 'border-black/5 bg-white/80'}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold">{product.name}</div>
            <div className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              {money.format(product.price)}
            </div>
          </div>
          <a
            href="#comprar"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white"
          >
            Comprar
          </a>
        </div>
      </div>
      <section className="relative flex min-h-[92svh] items-end overflow-hidden pt-20 md:items-center">
        <div
          className={`absolute inset-0 ${dark ? 'bg-[radial-gradient(circle_at_65%_45%,#102d6a_0%,#03050a_48%)]' : 'bg-[radial-gradient(circle_at_65%_45%,#e9f2ff_0%,#fff_55%)]'}`}
        />
        <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 65vw"
            className="object-cover [mask-image:linear-gradient(to_left,black_65%,transparent)]"
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-72 md:py-32">
          <span className="eyebrow text-blue-500">{product.brand}</span>
          <h1 className="mt-4 max-w-4xl text-[clamp(3.7rem,9vw,9rem)] font-black leading-[.84] tracking-[-.07em]">
            {product.name}
          </h1>
          <p
            className={`mt-7 max-w-xl text-xl leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}
          >
            {product.tagline}
          </p>
          <div className="mt-8 flex items-center gap-4">
            <a
              href="#descubrir"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white"
            >
              Descubrir
            </a>
            <span className="text-sm font-semibold">Desde {money.format(product.price)}</span>
          </div>
        </div>
      </section>
      <section id="descubrir" className={`px-6 py-28 ${dark ? 'bg-black' : 'bg-[#f5f7fa]'}`}>
        <div className="mx-auto max-w-5xl text-center">
          <span className="eyebrow">Diseñado para sorprender</span>
          <h2 className="mt-5 text-[clamp(2.8rem,6vw,6rem)] font-black leading-[.95] tracking-[-.06em]">
            {product.description}
          </h2>
        </div>
      </section>
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {(product.highlights.length
            ? product.highlights
            : [
                {
                  title: 'Diseño premium',
                  description: 'Materiales, acabados y experiencia seleccionados.',
                },
                {
                  title: 'Rendimiento confiable',
                  description: 'Tecnología pensada para acompañarte todos los días.',
                },
                {
                  title: 'Respaldo Nexora',
                  description: 'Atención antes, durante y después de tu compra.',
                },
              ]
          ).map((item, index) => (
            <article
              key={item.title}
              className={`min-h-64 rounded-[32px] p-8 ${dark ? 'bg-white/5' : 'bg-slate-100'}`}
            >
              <span className="text-xs font-bold text-blue-500">0{index + 1}</span>
              <h3 className="mt-16 text-2xl font-bold">{item.title}</h3>
              <p className={`mt-3 leading-6 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section id="comprar" className={`${dark ? 'bg-[#080b12]' : 'bg-slate-100'} px-6 py-24`}>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="relative min-h-[460px] overflow-hidden rounded-[40px] bg-white">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="eyebrow">Configura el tuyo</span>
            <h2 className="mt-3 text-5xl font-black tracking-[-.05em]">{product.name}</h2>
            {product.colors.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 text-sm font-bold">Color: {color}</p>
                <div className="flex gap-3">
                  {product.colors.map((item) => (
                    <button
                      key={item.name}
                      aria-label={item.name}
                      onClick={() => setColor(item.name)}
                      className={`size-10 rounded-full border-4 transition ${color === item.name ? 'scale-110 border-blue-500' : 'border-white/40'}`}
                      style={{ backgroundColor: item.hex }}
                    />
                  ))}
                </div>
              </div>
            )}
            {product.models.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 text-sm font-bold">Modelo o capacidad</p>
                <div className="flex flex-wrap gap-2">
                  {product.models.map((item) => (
                    <button
                      key={item}
                      onClick={() => setModel(item)}
                      className={`rounded-xl border px-5 py-3 text-sm font-semibold ${model === item ? 'border-blue-500 bg-blue-500 text-white' : 'border-slate-300'}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-9 text-3xl font-black">{money.format(product.price)}</div>
            <p className={`mt-3 text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              {product.warrantyNote}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button className="rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:scale-105">
                Agregar al carrito
              </button>
              <a
                href="/soporte"
                className="rounded-full border border-current px-7 py-4 text-sm font-bold"
              >
                Consultar por soporte
              </a>
            </div>
          </div>
        </div>
      </section>
      {product.specifications.length > 0 && (
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-4xl font-black tracking-tight">Especificaciones de referencia</h2>
            <div className="mt-10 divide-y divide-current/10">
              {product.specifications.map((item) => (
                <div key={item.label} className="grid gap-2 py-5 sm:grid-cols-2">
                  <span className="font-semibold">{item.label}</span>
                  <span className={dark ? 'text-slate-400' : 'text-slate-500'}>{item.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs opacity-60">
              Información demostrativa. Confirma las especificaciones finales antes de comprar.
            </p>
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section
          className={`${dark ? 'bg-white text-slate-950' : 'bg-[#071022] text-white'} px-6 py-20`}
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex items-end justify-between">
              <div>
                <span className="eyebrow">También te puede gustar</span>
                <h2 className="mt-3 text-4xl font-black">Completa tu experiencia.</h2>
              </div>
              <Link href="/tienda" className="text-sm font-bold text-blue-500">
                Ver tienda →
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
