import SupportExperience from '@/components/SupportExperience'
import { getStorefrontServices } from '@/lib/storefront'

export const metadata = {
  title: 'Nexora Tech Support',
  description: 'Servicio técnico, seguridad, redes y soporte tecnológico especializado.',
}

export default async function SupportPage() {
  const services = await getStorefrontServices()
  return <SupportExperience services={services} />
}
