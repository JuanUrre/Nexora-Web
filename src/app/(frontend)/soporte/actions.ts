'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type ServiceActionState = {
  ok: boolean
  message: string
  requestNumber?: string
}

export type TrackingActionState = {
  ok: boolean
  message: string
  status?: string
  createdAt?: string
}

export type QuoteActionState = {
  ok: boolean
  message: string
}

const clean = (value: FormDataEntryValue | null, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

const attentionModes = ['En tienda', 'A domicilio', 'Soporte remoto'] as const

export async function createServiceRequest(
  _previous: ServiceActionState,
  formData: FormData,
): Promise<ServiceActionState> {
  const attentionMode = attentionModes.find(
    (mode) => mode === clean(formData.get('attentionMode'), 50),
  )
  const data = {
    fullName: clean(formData.get('fullName'), 120),
    phone: clean(formData.get('phone'), 40),
    email: clean(formData.get('email'), 160).toLowerCase(),
    deviceType: clean(formData.get('deviceType'), 100),
    brandModel: clean(formData.get('brandModel'), 140),
    service: clean(formData.get('service'), 160),
    problemDescription: clean(formData.get('problemDescription'), 2000),
    attentionMode,
    preferredDate: clean(formData.get('preferredDate'), 30) || undefined,
  }

  if (
    !data.fullName ||
    !data.phone ||
    !data.email ||
    !data.deviceType ||
    !data.service ||
    !data.problemDescription ||
    !attentionMode
  ) {
    return { ok: false, message: 'Completa todos los campos obligatorios.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, message: 'Ingresa un correo electrónico válido.' }
  }
  if (!/^[+\d\s().-]{7,40}$/.test(data.phone)) {
    return { ok: false, message: 'Ingresa un teléfono válido.' }
  }

  try {
    const payload = await getPayload({ config })
    const serviceExists = await payload.find({
      collection: 'services',
      overrideAccess: false,
      depth: 0,
      limit: 1,
      where: { title: { equals: data.service } },
    })
    if (!serviceExists.docs.length) {
      return { ok: false, message: 'Selecciona un servicio disponible en el catálogo.' }
    }
    const document = await payload.create({
      collection: 'service-requests',
      overrideAccess: false,
      data: { ...data, attentionMode, status: 'received' },
    })
    return {
      ok: true,
      message: 'Solicitud recibida. Nuestro equipo te contactará pronto.',
      requestNumber: document.requestNumber ?? undefined,
    }
  } catch (error) {
    console.error('No fue posible guardar una solicitud de servicio.', error)
    return { ok: false, message: 'No pudimos registrar la solicitud. Inténtalo nuevamente.' }
  }
}

export async function trackServiceRequest(
  _previous: TrackingActionState,
  formData: FormData,
): Promise<TrackingActionState> {
  const requestNumber = clean(formData.get('requestNumber'), 40).toUpperCase()
  const email = clean(formData.get('email'), 160).toLowerCase()

  if (!/^NX-\d{4}-[A-Z0-9]{6}$/.test(requestNumber) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Verifica el número de solicitud y el correo registrado.' }
  }

  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'service-requests',
      overrideAccess: true,
      depth: 0,
      limit: 1,
      select: { requestNumber: true, status: true, createdAt: true },
      where: {
        and: [
          { requestNumber: { equals: requestNumber } },
          { email: { equals: email } },
        ],
      },
    })
    const request = result.docs[0]
    if (!request) {
      return { ok: false, message: 'No encontramos una solicitud con esos datos.' }
    }

    const labels: Record<string, string> = {
      received: 'Solicitud recibida',
      diagnosis: 'Equipo en diagnóstico',
      approval: 'Pendiente de aprobación',
      repair: 'En reparación',
      ready: 'Listo para entrega',
      completed: 'Servicio finalizado',
    }
    return {
      ok: true,
      message: 'Encontramos tu solicitud.',
      status: labels[request.status] ?? 'Estado en actualización',
      createdAt: request.createdAt,
    }
  } catch (error) {
    console.error('No fue posible consultar el seguimiento del servicio.', error)
    return { ok: false, message: 'No pudimos consultar el estado. Inténtalo nuevamente.' }
  }
}

export async function createBusinessQuote(
  _previous: QuoteActionState,
  formData: FormData,
): Promise<QuoteActionState> {
  const data = {
    contactName: clean(formData.get('contactName'), 120),
    company: clean(formData.get('company'), 160),
    email: clean(formData.get('email'), 160).toLowerCase(),
    phone: clean(formData.get('phone'), 40),
    solution: clean(formData.get('solution'), 140),
    message: clean(formData.get('message'), 2400),
  }

  if (!data.contactName || !data.email || !data.phone || !data.solution || !data.message) {
    return { ok: false, message: 'Completa los campos obligatorios para solicitar la cotización.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, message: 'Ingresa un correo electrónico válido.' }
  }
  if (!/^[+\d\s().-]{7,40}$/.test(data.phone)) {
    return { ok: false, message: 'Ingresa un teléfono válido.' }
  }

  try {
    const payload = await getPayload({ config })
    const generalRequests = new Set(['Consulta general', 'Consulta empresarial'])
    if (!generalRequests.has(data.solution)) {
      const solutionExists = await payload.find({
        collection: 'business-solutions',
        overrideAccess: false,
        depth: 0,
        limit: 1,
        where: { title: { equals: data.solution } },
      })
      if (!solutionExists.docs.length) {
        return { ok: false, message: 'Selecciona una solución empresarial disponible.' }
      }
    }
    await payload.create({ collection: 'quotes', overrideAccess: false, data })
    return { ok: true, message: 'Recibimos tu solicitud. El equipo Nexora revisará los datos.' }
  } catch (error) {
    console.error('No fue posible registrar una solicitud de cotización.', error)
    return { ok: false, message: 'No pudimos registrar la solicitud. Inténtalo nuevamente.' }
  }
}
