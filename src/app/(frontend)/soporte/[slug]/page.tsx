import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getStorefrontServices } from '@/lib/storefront'

async function findService(slug: string) {
  const services = await getStorefrontServices()
  return services.find((service) => service.slug === slug) ?? null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = await findService(slug)
  return service
    ? { title: `${service.title} | Nexora Tech Support`, description: service.summary || service.title }
    : {}
}

export default async function TechnicalServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await findService(slug)
  if (!service) notFound()

  return (
    <main className="bg-white pt-14">
      <section className="bg-[#05070c] px-6 py-28 text-white md:py-40">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-blue-300">Nexora Tech Support</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)] font-black leading-[.9] tracking-[-.065em]">
            {service.title}
          </h1>
          {service.summary && <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-300">{service.summary}</p>}
          <Link
            href="/soporte#solicitud"
            className="mt-8 inline-flex rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950"
          >
            Solicitar servicio
          </Link>
        </div>
      </section>
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="whitespace-pre-line text-lg leading-8 text-slate-600">
            {service.description || service.summary}
          </p>
          {service.benefits.length > 0 && (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="rounded-2xl bg-slate-50 p-5 text-sm font-medium">
                  {benefit}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  )
}
