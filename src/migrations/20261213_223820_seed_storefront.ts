import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'
import { initialBusinessSolutions } from '../lib/business-catalog'

const categoryGroups = [
  {
    name: 'Celulares',
    slug: 'celulares',
    children: ['iPhone', 'Samsung', 'Xiaomi', 'Motorola', 'Otras marcas'],
  },
  {
    name: 'Computadores',
    slug: 'computadores',
    children: [
      'Portátiles',
      'Computadores de escritorio',
      'All-in-One',
      'Equipos gamer',
      'Monitores',
    ],
  },
  {
    name: 'Accesorios',
    slug: 'accesorios',
    children: [
      'AirPods y audífonos',
      'Estuches y protectores',
      'Cargadores y cables',
      'Smartwatches',
      'Parlantes',
      'Teclados y ratones',
      'Baterías portátiles',
    ],
  },
  {
    name: 'Tecnología creativa',
    slug: 'tecnologia-creativa',
    children: [
      'Cámaras fotográficas',
      'Cámaras de acción',
      'Drones',
      'Micrófonos',
      'Iluminación LED',
      'Trípodes y estabilizadores',
    ],
  },
  {
    name: 'Seguridad electrónica',
    slug: 'seguridad-electronica',
    children: [
      'Cámaras WiFi',
      'Cámaras IP',
      'Kits CCTV',
      'DVR y NVR',
      'Videoporteros',
      'Alarmas',
      'Control de acceso',
    ],
  },
  {
    name: 'Componentes y hardware',
    slug: 'componentes-hardware',
    children: [
      'Procesadores',
      'Memorias RAM',
      'Discos SSD y HDD',
      'Tarjetas gráficas',
      'Tarjetas madre',
      'Fuentes de poder',
      'Refrigeración',
      'Gabinetes',
      'Equipos de redes',
    ],
  },
]

const technicalServices = [
  ['mantenimiento-preventivo-correctivo', 'Mantenimiento preventivo y correctivo'],
  ['diagnostico-reparacion-computadores', 'Diagnóstico y reparación de computadores'],
  ['reparacion-hardware', 'Reparación de hardware'],
  ['instalacion-software', 'Instalación de software'],
  ['instalacion-sistemas-operativos', 'Instalación de sistemas operativos'],
  ['formateo-optimizacion', 'Formateo y optimización'],
  ['recuperacion-informacion', 'Recuperación de información'],
  ['instalacion-camaras-cctv', 'Instalación de cámaras CCTV'],
  ['configuracion-redes', 'Configuración de redes'],
  ['cableado-estructurado', 'Cableado estructurado'],
  ['soporte-remoto', 'Soporte remoto'],
  ['asesoria-tecnologica', 'Asesoría tecnológica'],
]

const skipCacheRevalidation = { skipCacheRevalidation: true }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const existingCategories = await payload.find({
    collection: 'categories',
    depth: 0,
    limit: 1000,
    pagination: false,
    overrideAccess: true,
    req,
  })
  const categoriesBySlug = new Map(existingCategories.docs.map((category) => [category.slug, category]))

  const ensureCategory = async (
    name: string,
    slug: string,
    parentID: number | null,
    sortOrder: number,
  ) => {
    const existing = categoriesBySlug.get(slug)
    if (existing) {
      const currentParent =
        existing.parent && typeof existing.parent === 'object'
          ? existing.parent.id
          : existing.parent
      if ((currentParent ?? null) !== parentID || existing.name !== name) {
        await payload.update({
          collection: 'categories',
          id: existing.id,
          data: { name, parent: parentID },
          overrideAccess: true,
          req,
          context: skipCacheRevalidation,
        })
      }
      return existing.id
    }

    const created = await payload.create({
      collection: 'categories',
      data: {
        name,
        slug,
        parent: parentID,
        sortOrder,
        visible: true,
        status: 'active',
      },
      overrideAccess: true,
      req,
      context: skipCacheRevalidation,
    })
    categoriesBySlug.set(slug, created)
    return created.id
  }

  for (const [sortOrder, group] of categoryGroups.entries()) {
    const parentID = await ensureCategory(group.name, group.slug, null, sortOrder)
    for (const [childOrder, name] of group.children.entries()) {
      const slug = name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      await ensureCategory(name, slug, parentID, childOrder)
    }
  }

  const currentServices = await payload.find({
    collection: 'services',
    depth: 0,
    limit: 500,
    pagination: false,
    overrideAccess: true,
    req,
  })
  const serviceSlugs = new Set(currentServices.docs.map((service) => service.slug))
  for (const [sortOrder, [slug, title]] of technicalServices.entries()) {
    if (serviceSlugs.has(slug)) continue
    await payload.create({
      collection: 'services',
      data: {
        title,
        slug,
        summary: `Servicio de ${title.toLowerCase()} disponible para solicitud desde Nexora Tech Support.`,
        description: `Servicio de ${title.toLowerCase()}. El alcance se revisa con la información que acompaña cada solicitud.`,
        sortOrder,
        visible: true,
      },
      overrideAccess: true,
      req,
      context: skipCacheRevalidation,
    })
  }

  const currentSolutions = await payload.find({
    collection: 'business-solutions',
    depth: 0,
    limit: 500,
    pagination: false,
    overrideAccess: true,
    req,
  })
  const solutionSlugs = new Set(currentSolutions.docs.map((solution) => solution.slug))
  for (const [sortOrder, solution] of initialBusinessSolutions.entries()) {
    if (solutionSlugs.has(solution.slug)) continue
    await payload.create({
      collection: 'business-solutions',
      data: {
        ...solution,
        benefits: solution.benefits.map((benefit) => ({ benefit })),
        sortOrder,
        visible: true,
      },
      overrideAccess: true,
      req,
      context: skipCacheRevalidation,
    })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Seeded CMS content is intentionally retained when rolling back schema.
}
