import Link from 'next/link'

export const metadata = {
  title: 'Nosotros | Nexora',
  description: 'Conoce las divisiones de Nexora Store, Nexora Tech Support y Nexora Business.',
}

export default function AboutPage() {
  return (
    <main className="bg-white pt-14">
      <section className="bg-[#05070c] px-6 py-28 text-white md:py-40">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-blue-300">Nosotros</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)] font-black leading-[.9] tracking-[-.065em]">
            Un ecosistema para acercar la tecnología.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-300">
            Nexora reúne productos tecnológicos, soporte técnico y soluciones para organizaciones en
            una experiencia conectada.
          </p>
        </div>
      </section>
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ['Nexora Store', 'Productos y categorías administrados desde el catálogo.', '/tienda'],
            ['Nexora Tech Support', 'Solicitudes y seguimiento de servicios técnicos.', '/soporte'],
            ['Nexora Business', 'Soluciones tecnológicas para organizaciones.', '/soluciones-empresariales'],
          ].map(([title, description, href]) => (
            <article key={title} className="rounded-[28px] bg-slate-50 p-7">
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{description}</p>
              <Link href={href} className="mt-6 inline-flex text-sm font-bold text-blue-600">
                Explorar <span className="ml-2" aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
