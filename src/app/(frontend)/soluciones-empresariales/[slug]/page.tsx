import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import QuoteForm from '@/components/QuoteForm'
import { getBusinessSolutions } from '@/lib/storefront'

async function findSolution(slug: string) {
  const configured = await getBusinessSolutions()
  return configured.find((solution) => solution.slug === slug) ?? null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const solution = await findSolution(slug)
  return solution
    ? {
        title: `${solution.title} | Nexora Business`,
        description: solution.summary || solution.title,
      }
    : {}
}

export default async function BusinessSolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const solution = await findSolution(slug)
  if (!solution) notFound()

  return (
    <main className="bg-white pt-14">
      <section className="relative isolate overflow-hidden bg-[#05070c] px-6 py-28 text-white md:py-40">
        {solution.image && (
          <Image
            src={solution.image}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="absolute inset-0 -z-10 object-cover opacity-35"
          />
        )}
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-blue-300">Nexora Business</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.2rem,8vw,8rem)] font-black leading-[.88] tracking-[-.065em]">
            {solution.title}
          </h1>
          {solution.summary && <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-300">{solution.summary}</p>}
        </div>
      </section>
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="eyebrow">Descripción</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">Una solución a la medida de tu organización.</h2>
            <p className="mt-6 whitespace-pre-line text-lg leading-8 text-slate-600">
              {solution.description || solution.summary}
            </p>
            {solution.benefits.length > 0 && (
              <>
                <h3 className="mt-10 text-xl font-bold">Aspectos a considerar</h3>
                <ul className="mt-4 grid gap-3">
                  {solution.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-slate-600">
                      <span className="text-blue-600" aria-hidden>✦</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div id="cotizar" className="scroll-mt-24">
            <p className="eyebrow mb-4">Siguiente paso</p>
            <QuoteForm solution={solution.title} />
          </div>
        </div>
      </section>
    </main>
  )
}
