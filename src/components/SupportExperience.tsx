'use client'

import { useActionState } from 'react'
import {
  createServiceRequest,
  trackServiceRequest,
  type ServiceActionState,
  type TrackingActionState,
} from '@/app/(frontend)/soporte/actions'
import type { StorefrontService } from '@/lib/storefront'

const initialState: ServiceActionState = { ok: false, message: '' }
const initialTrackingState: TrackingActionState = { ok: false, message: '' }

export default function SupportExperience({ services: cmsServices }: { services: StorefrontService[] }) {
  const [state, action, pending] = useActionState(createServiceRequest, initialState)
  const [trackingState, trackingAction, trackingPending] = useActionState(
    trackServiceRequest,
    initialTrackingState,
  )
  const services = cmsServices.map((service) => ({
    title: service.title,
    description: service.summary || service.description,
  }))

  return (
    <main className="bg-white pt-14">
      <section className="relative overflow-hidden bg-[#071022] px-6 py-28 text-white md:py-40">
        <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-blue-600/30 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl">
          <span className="eyebrow text-blue-300">Nexora Tech Support</span>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.5rem,8vw,8rem)] font-black leading-[.86] tracking-[-.065em]">
            Tu tecnología,
            <br />
            en las mejores manos.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-2xl">
            Soluciones especializadas para que tus dispositivos vuelvan a funcionar como deben.
          </p>
          <a
            href="#solicitud"
            className="mt-9 inline-block rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950"
          >
            Solicitar diagnóstico
          </a>
        </div>
      </section>
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow">Servicios especializados</span>
          <h2 className="section-title max-w-4xl">Respuestas claras. Soluciones que duran.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, description }, index) => (
              <article
                key={title}
                className="rounded-[28px] border border-black/5 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-xs font-bold text-blue-600">0{index + 1}</span>
                <h3 className="mt-12 text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {description || 'Solicita información para este servicio técnico.'}
                </p>
                <a href="#solicitud" className="mt-6 inline-block text-sm font-bold text-blue-600">
                  Solicitar cotización →
                </a>
              </article>
            ))}
            {!services.length && (
              <p className="rounded-[28px] border border-dashed border-slate-300 p-7 text-sm text-slate-500 md:col-span-2 lg:col-span-3">
                Los servicios aparecerán aquí al publicarlos desde el panel de Nexora.
              </p>
            )}
          </div>
        </div>
      </section>
      <section id="solicitud" className="bg-[#eef3f8] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="eyebrow">Cuéntanos qué sucede</span>
            <h2 className="section-title">Empecemos tu diagnóstico.</h2>
            <p className="mt-5 leading-7 text-slate-500">
              Completa el formulario y recibirás un número de solicitud. Los datos se almacenan de
              forma privada para gestión del equipo Nexora.
            </p>
            <div className="mt-8 rounded-2xl bg-white p-6">
              <div className="text-sm font-bold">Atención disponible</div>
              <p className="mt-2 text-sm text-slate-500">
                En tienda · A domicilio · Soporte remoto
              </p>
            </div>
          </div>
          <form
            action={action}
            className="grid gap-4 rounded-[32px] bg-white p-6 shadow-sm md:grid-cols-2 md:p-9"
          >
            <Field label="Nombre completo *" name="fullName" />
            <Field label="Teléfono *" name="phone" />
            <Field label="Correo electrónico *" name="email" type="email" />
            <Field
              label="Tipo de dispositivo *"
              name="deviceType"
              placeholder="Portátil, cámara, celular..."
            />
            <Field label="Marca y modelo" name="brandModel" />
            <label className="grid gap-2 text-sm font-semibold">
              Servicio requerido *
              <select name="service" required className="form-control">
                <option value="">Selecciona</option>
                {services.map(({ title }) => (
                  <option key={title}>{title}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold md:col-span-2">
              Descripción del problema *
              <textarea
                name="problemDescription"
                required
                rows={5}
                className="form-control resize-none"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Modalidad *
              <select name="attentionMode" required className="form-control">
                <option>En tienda</option>
                <option>A domicilio</option>
                <option>Soporte remoto</option>
              </select>
            </label>
            <Field label="Fecha preferida" name="preferredDate" type="date" />
            <div className="md:col-span-2">
              <button
                disabled={pending}
                className="w-full rounded-full bg-blue-600 px-6 py-4 text-sm font-bold text-white disabled:opacity-50"
              >
                {pending ? 'Registrando...' : 'Solicitar diagnóstico'}
              </button>
              {state.message && (
                <div
                  className={`mt-4 rounded-xl p-4 text-sm ${state.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}
                >
                  {state.message}
                  {state.requestNumber && (
                    <strong className="mt-1 block">Número: {state.requestNumber}</strong>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="eyebrow">Seguimiento de servicio</span>
          <h2 className="section-title">Conoce el estado de tu equipo.</h2>
          <form action={trackingAction} className="mx-auto mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
            <label className="grid gap-2 text-left text-xs font-semibold text-slate-600">
              Número de solicitud
              <input
                name="requestNumber"
                required
                placeholder="NX-2026-A1B2C3"
                className="form-control"
              />
            </label>
            <label className="grid gap-2 text-left text-xs font-semibold text-slate-600">
              Correo registrado
              <input
                type="email"
                name="email"
                required
                className="form-control"
                autoComplete="email"
              />
            </label>
            <button
              disabled={trackingPending}
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white disabled:opacity-50 sm:col-span-2"
            >
              {trackingPending ? 'Consultando...' : 'Consultar estado'}
            </button>
            {trackingState.message && (
              <div
                aria-live="polite"
                className={`rounded-xl p-4 text-left text-sm sm:col-span-2 ${trackingState.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}
              >
                {trackingState.message}
                {trackingState.status && <strong className="mt-1 block">{trackingState.status}</strong>}
                {trackingState.createdAt && (
                  <span className="mt-1 block text-xs">
                    Recibida: {new Date(trackingState.createdAt).toLocaleDateString('es-CO')}
                  </span>
                )}
              </div>
            )}
          </form>
          <div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              'Solicitud recibida',
              'En diagnóstico',
              'Aprobación',
              'En reparación',
              'Listo',
              'Finalizado',
            ].map((item, index) => (
              <div key={item} className="rounded-xl bg-slate-50 p-4 text-left">
                <span className="text-xs font-black text-blue-600">0{index + 1}</span>
                <div className="mt-5 text-xs font-semibold">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function Field({
  label,
  ...props
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input required={label.includes('*')} className="form-control" {...props} />
    </label>
  )
}
