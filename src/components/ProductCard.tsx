import Image from 'next/image'
import Link from 'next/link'
import type { CatalogProduct } from '@/lib/catalog'

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export default function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-black/[.05] bg-[#f7f8fa] p-5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,23,42,.12)]">
      <button
        aria-label={`Agregar ${product.name} a favoritos`}
        className="absolute right-5 top-5 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-lg shadow-sm transition hover:scale-110"
      >
        ♡
      </button>
      <Link
        href={`/producto/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 90vw, 30vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="pt-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[.18em] text-blue-600">
            {product.categoryName}
          </span>
          <span className="text-[11px] text-emerald-600">● Disponible</span>
        </div>
        <h3 className="text-xl font-bold tracking-tight">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-500">{product.tagline}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="text-lg font-bold">{money.format(product.price)}</div>
            {product.previousPrice && (
              <div className="text-xs text-slate-400 line-through">
                {money.format(product.previousPrice)}
              </div>
            )}
          </div>
          <Link
            href={`/producto/${product.slug}`}
            className="rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600"
          >
            Ver producto
          </Link>
        </div>
      </div>
    </article>
  )
}
