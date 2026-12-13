import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const result = await payload.find({
    collection: 'categories',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    req,
    where: { slug: { equals: 'iphone' } },
  })
  const category = result.docs[0]
  if (!category || category.name === 'iPhone') return

  await payload.update({
    collection: 'categories',
    id: category.id,
    data: { name: 'iPhone' },
    overrideAccess: true,
    req,
    context: { skipCacheRevalidation: true },
  })
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
