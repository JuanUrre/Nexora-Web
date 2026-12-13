import QuoteForm from '@/components/QuoteForm'
import { getSiteSettings } from '@/lib/storefront'

export const metadata = {
  title: 'Contacto | Nexora',
  description: 'Comunícate con Nexora o envía una consulta.',
}

export default async function ContactPage() {
  const settings = await getSiteSettings()
  const whatsapp = settings.contact?.whatsapp?.replace(/\D/g, '')
  const email = settings.contact?.email

  return (
    <main className="bg-[#eef3f8] px-6 pb-24 pt-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Contacto</p>
          <h1 className="section-title">Conversemos.</h1>
          <p className="mt-5 max-w-lg leading-7 text-slate-600">
            Comparte tu consulta y el equipo podrá revisarla. Los canales se mostrarán aquí cuando se
            configuren desde el panel administrativo.
          </p>
          <div className="mt-8 grid gap-3">
            {email && (
              <a className="rounded-2xl bg-white p-5 text-sm font-semibold" href={`mailto:${email}`}>
                Correo electrónico · {email}
              </a>
            )}
            {whatsapp && (
              <a
                className="rounded-2xl bg-white p-5 text-sm font-semibold"
                href={`https://wa.me/${whatsapp}`}
                rel="noreferrer"
                target="_blank"
              >
                Contactar por WhatsApp
              </a>
            )}
          </div>
        </div>
        <QuoteForm solution="Consulta general" />
      </div>
    </main>
  )
}
