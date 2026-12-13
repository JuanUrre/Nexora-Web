import Image from 'next/image'
import Link from 'next/link'

export default function NexoraLogo({
  compact = false,
  logoUrl = '/nexora/logo-placeholder.svg',
}: {
  compact?: boolean
  logoUrl?: string
}) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Nexora, inicio">
      <span className="relative size-8 overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
        <Image
          src={logoUrl}
          alt=""
          fill
          unoptimized
          loading="eager"
          sizes="32px"
          className="scale-[1.55] object-cover object-top"
        />
      </span>
      {!compact && (
        <span className="text-[15px] font-extrabold tracking-[0.26em] text-slate-950">NEXORA</span>
      )}
    </Link>
  )
}
