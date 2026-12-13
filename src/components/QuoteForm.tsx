'use client'

import { useActionState } from 'react'
import {
  createBusinessQuote,
  type QuoteActionState,
} from '@/app/(frontend)/soporte/actions'

const initialState: QuoteActionState = { ok: false, message: '' }

export default function QuoteForm({ solution }: { solution: string }) {
  const [state, action, pending] = useActionState(createBusinessQuote, initialState)

  return (
    <form
      action={action}
      className="grid gap-4 rounded-[30px] bg-white p-6 text-slate-950 shadow-xl md:grid-cols-2 md:p-8"
    >
      <input type="hidden" name="solution" value={solution} />
      <label className="grid gap-2 text-sm font-semibold">
        Nombre de contacto *
        <input name="contactName" required maxLength={120} className="form-control" />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Empresa u organización
        <input name="company" maxLength={160} className="form-control" />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Correo electrónico *
        <input name="email" type="email" required maxLength={160} className="form-control" />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Teléfono *
        <input name="phone" type="tel" required maxLength={40} className="form-control" />
      </label>
      <label className="grid gap-2 text-sm font-semibold md:col-span-2">
        Cuéntanos sobre tu necesidad *
        <textarea name="message" required maxLength={2400} rows={5} className="form-control resize-y" />
      </label>
      <div className="md:col-span-2">
        <button
          disabled={pending}
          className="w-full rounded-full bg-blue-600 px-6 py-4 text-sm font-bold text-white disabled:opacity-50"
        >
          {pending ? 'Enviando...' : 'Solicitar cotización'}
        </button>
        {state.message && (
          <p
            aria-live="polite"
            className={`mt-4 rounded-xl p-4 text-sm ${state.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  )
}
