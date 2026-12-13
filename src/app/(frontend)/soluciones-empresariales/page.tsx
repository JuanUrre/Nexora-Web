import Link from 'next/link'
import QuoteForm from '@/components/QuoteForm'
import { getBusinessSolutions } from '@/lib/storefront'

export const metadata = {
  title: 'Soluciones empresariales | Nexora Business',
  description: 'Soluciones tecnológicas para empresas, comercios, emprendedores e instituciones.',
}

export default async function BusinessPage() {
  const configuredSolutions = await getBusinessSolutions()
  const solutions = configuredSolutions

  return (
    <main className="bg-white pt-14">
      <section className="bg-[#05070c] px-6 py-28 text-white md:py-40">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-blue-300">Nexora Business</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.2rem,8vw,8rem)] font-black leading-[.88] tracking-[-.065em]">
            Tecnología para hacer crecer tus ideas.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Soluciones tecnológicas para empresas, comercios, emprendedores e instituciones.
          </p>
          <a href="#cotizar" className="mt-8 inline-block rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950">
            Conversar con Nexora
          </a>
        </div>
      </section>
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">Áreas de solución</p>
          <h2 className="section-title max-w-4xl">Un aliado para tu siguiente etapa.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <article key={solution.id} className="rounded-[28px] bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <h3 className="text-2xl font-bold tracking-tight">{solution.title}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{solution.summary}</p>
                <Link
                  href={`/soluciones-empresariales/${solution.slug}`}
                  className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
                >
                  Conocer solución
                </Link>
              </article>
            ))}
            {!solutions.length && (
              <p className="rounded-[28px] border border-dashed border-slate-300 p-7 text-sm text-slate-500 md:col-span-2 lg:col-span-3">
                Las soluciones aparecerán aquí al publicarlas desde el panel de Nexora.
              </p>
            )}
          </div>
        </div>
      </section>
      <section id="cotizar" className="bg-[#eef3f8] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Hablemos de tu proyecto</p>
            <h2 className="section-title">Solicita una cotización.</h2>
            <p className="mt-5 leading-7 text-slate-600">
              Comparte el contexto de tu organización y el equipo podrá revisar tu solicitud.
            </p>
          </div>
          <QuoteForm solution="Consulta empresarial" />
        </div>
      </section>
    </main>
  )
}
