'use client'

import Link from 'next/link'
import { useState } from 'react'
import NexoraLogo from '@/components/NexoraLogo'
import type {
  CategoryNavigation,
  StorefrontService,
  StorefrontSolution,
  StorefrontNavigationLink,
} from '@/lib/storefront'

type Props = {
  children: React.ReactNode
  categories: CategoryNavigation[]
  services: StorefrontService[]
  solutions: StorefrontSolution[]
  navigation: StorefrontNavigationLink[]
  logoUrl?: string
  contactEmail?: string
  socialLinks: { network: string; url: string }[]
  business?: { name?: string | null; description?: string | null; address?: string | null }
}

function Icon({ name }: { name: 'menu' | 'search' | 'user' | 'bag' | 'close' | 'chevron' }) {
  const paths = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5.5 20c.8-4 3-6 6.5-6s5.7 2 6.5 6" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m7 10 5 5 5-5" />,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-[1.7]">
      {paths[name]}
    </svg>
  )
}

function CategoryLinks({
  categories,
  onNavigate,
  depth = 0,
}: {
  categories: CategoryNavigation[]
  onNavigate?: () => void
  depth?: number
}) {
  return categories.map((category) => (
    <div key={category.id} className="min-w-0">
      <Link
        href={`/tienda/${category.slug}`}
        onClick={onNavigate}
        className={`${depth === 0 ? 'text-sm font-semibold' : 'text-xs'} text-white transition hover:text-blue-300`}
      >
        {category.name}
      </Link>
      {category.children.length > 0 && (
        <div className={`mt-3 grid gap-3 ${depth === 0 ? 'pl-0' : 'border-l border-white/10 pl-3'}`}>
          <CategoryLinks categories={category.children} onNavigate={onNavigate} depth={depth + 1} />
        </div>
      )}
    </div>
  ))
}

export default function SiteChrome({
  children,
  categories,
  services,
  solutions,
  navigation,
  logoUrl,
  contactEmail,
  socialLinks,
  business,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [mobileStoreOpen, setMobileStoreOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileBusinessOpen, setMobileBusinessOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
    setMobileStoreOpen(false)
    setMobileServicesOpen(false)
    setMobileBusinessOpen(false)
  }

  return (
    <>
      <header
        onMouseLeave={() => setMegaMenuOpen(false)}
        className="fixed inset-x-0 top-0 z-50 mx-auto flex h-14 max-w-[1440px] items-center justify-between border-b border-white/30 bg-white/80 px-4 backdrop-blur-2xl md:top-3 md:h-14 md:rounded-2xl md:border md:border-black/5 md:px-6 md:shadow-[0_12px_40px_rgba(15,23,42,.07)]"
      >
        <NexoraLogo logoUrl={logoUrl} />
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Navegación principal">
          {navigation.map((item) =>
            item.url === '/tienda' ? (
              <button
                key={`${item.label}-${item.url}`}
                type="button"
                aria-expanded={megaMenuOpen}
                onMouseEnter={() => setMegaMenuOpen(true)}
                onFocus={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen((open) => !open)}
                className="text-[12px] font-medium text-slate-600 transition hover:text-blue-600"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={`${item.label}-${item.url}`}
                href={item.url}
                className="text-[12px] font-medium text-slate-600 transition hover:text-blue-600"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-1">
          <button
            aria-label="Buscar productos"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-full p-2.5 transition hover:bg-slate-100"
          >
            <Icon name="search" />
          </button>
          <Link
            href="/admin"
            aria-label="Cuenta de usuario"
            className="hidden rounded-full p-2.5 transition hover:bg-slate-100 sm:block"
          >
            <Icon name="user" />
          </Link>
          <Link
            href="/tienda#carrito"
            aria-label="Carrito de compras"
            className="rounded-full p-2.5 transition hover:bg-slate-100"
          >
            <Icon name="bag" />
          </Link>
          <button
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2.5 transition hover:bg-slate-100 xl:hidden"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
        {searchOpen && (
          <form
            action="/tienda"
            className="absolute inset-x-3 top-[66px] mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-2xl"
          >
            <Icon name="search" />
            <input
              name="q"
              autoFocus
              aria-label="Buscar en la tienda"
              placeholder="Buscar productos Nexora"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button className="rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white">
              Buscar
            </button>
          </form>
        )}
        {megaMenuOpen && (
          <div
            className="absolute inset-x-0 top-full hidden animate-mega-menu border-t border-white/10 bg-[#05070c] px-8 py-10 text-white shadow-2xl xl:block"
            onMouseEnter={() => setMegaMenuOpen(true)}
          >
            <div className="mx-auto grid max-w-7xl grid-cols-[.8fr_2fr] gap-12">
              <div>
                <p className="eyebrow text-blue-300">Explora Nexora Store</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                  Tecnología para cada idea.
                </h2>
                <Link
                  href="/tienda"
                  onClick={() => setMegaMenuOpen(false)}
                  className="mt-7 inline-flex text-sm font-semibold text-blue-300 hover:text-white"
                >
                  Ver toda la tienda <span aria-hidden className="ml-2">↗</span>
                </Link>
              </div>
              {categories.length > 0 ? (
                <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-3">
                  <CategoryLinks categories={categories} onNavigate={() => setMegaMenuOpen(false)} />
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  Las categorías visibles aparecerán aquí cuando se publiquen en el administrador.
                </p>
              )}
            </div>
          </div>
        )}
      </header>
      {menuOpen && (
        <nav
          aria-label="Menú móvil"
          className="fixed inset-x-0 bottom-0 top-14 z-40 animate-mega-menu overflow-y-auto border-b border-white/10 bg-[#05070c] p-5 text-white shadow-xl xl:hidden"
        >
          <div className="mx-auto max-w-xl divide-y divide-white/10">
            {navigation.map((item) => {
              const isStore = item.url === '/tienda'
              const isServices = item.url === '/soporte'
              const isBusiness = item.url === '/soluciones-empresariales'
              const open = isStore
                ? mobileStoreOpen
                : isServices
                  ? mobileServicesOpen
                  : mobileBusinessOpen
              const toggle = isStore
                ? () => setMobileStoreOpen(!mobileStoreOpen)
                : isServices
                  ? () => setMobileServicesOpen(!mobileServicesOpen)
                  : () => setMobileBusinessOpen(!mobileBusinessOpen)

              return (
                <div key={`${item.label}-${item.url}`} className="py-2">
                  {isStore || isServices || isBusiness ? (
                    <>
                      <div className="flex items-center justify-between">
                        <Link href={item.url} onClick={closeMenu} className="py-3 text-xl font-semibold">
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label={`${open ? 'Contraer' : 'Expandir'} ${item.label}`}
                          aria-expanded={open}
                          onClick={toggle}
                          className="rounded-full p-2 text-slate-300 hover:bg-white/10"
                        >
                          <Icon name="chevron" />
                        </button>
                      </div>
                      {open && isStore && (
                        <div className="grid gap-4 pb-4 pl-3">
                          <Link href="/tienda" onClick={closeMenu} className="text-sm text-blue-300">
                            Ver toda la tienda
                          </Link>
                          <CategoryLinks categories={categories} onNavigate={closeMenu} />
                        </div>
                      )}
                      {open && isServices && (
                        <div className="grid gap-3 pb-4 pl-3">
                          {services.map((service) => (
                            <Link
                              key={service.id}
                              href={`/soporte/${service.slug}`}
                              onClick={closeMenu}
                              className="text-sm text-slate-300"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      )}
                      {open && isBusiness && (
                        <div className="grid gap-3 pb-4 pl-3">
                          {solutions.map((solution) => (
                            <Link
                              key={solution.id}
                              href={`/soluciones-empresariales/${solution.slug}`}
                              onClick={closeMenu}
                              className="text-sm text-slate-300"
                            >
                              {solution.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link href={item.url} onClick={closeMenu} className="block py-3 text-xl font-semibold">
                      {item.label}
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </nav>
      )}
      {children}
      <Footer
        logoUrl={logoUrl}
        contactEmail={contactEmail}
        socialLinks={socialLinks}
        business={business}
      />
    </>
  )
}

function Footer({
  logoUrl,
  contactEmail,
  socialLinks,
  business,
}: {
  logoUrl?: string
  contactEmail?: string
  socialLinks: { network: string; url: string }[]
  business?: { name?: string | null; description?: string | null; address?: string | null }
}) {
  return (
    <footer className="nexora-ink-bg px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-5 brightness-0 invert">
            <NexoraLogo logoUrl={logoUrl} />
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            {business?.description ||
              'Tecnología sin límites. Tienda, soporte especializado y soluciones para organizaciones.'}
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold">Nexora Store</h2>
          <div className="grid gap-2 text-sm text-slate-400">
            <Link href="/tienda">Tienda</Link>
            <Link href="/soporte">Servicios técnicos</Link>
            <Link href="/soluciones-empresariales">Nexora Business</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold">Nexora</h2>
          <div className="grid gap-2 text-sm text-slate-400">
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/contacto">Contacto</Link>
            <Link href="/admin">Administración</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold">Conversemos</h2>
          <div className="grid gap-2 text-sm text-slate-400">
            {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
            {business?.address && <span>{business.address}</span>}
            {socialLinks.map((item) => (
              <a key={`${item.network}-${item.url}`} href={item.url} rel="noreferrer" target="_blank">
                {item.network}
              </a>
            ))}
            {!contactEmail && socialLinks.length === 0 && <Link href="/contacto">Formulario de contacto</Link>}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {business?.name || 'Nexora'}.</span>
        <span>Precios expresados en pesos colombianos cuando se publiquen.</span>
      </div>
    </footer>
  )
}
