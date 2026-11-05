import type { Config } from '@/payload-types'

import configPromise from '@payload-config'
import { type DataFromGlobalSlug, getPayload } from 'payload'
import { unstable_cache } from 'next/cache'

type Global = keyof Config['globals']

async function getGlobal<T extends Global>(slug: T, depth = 0): Promise<DataFromGlobalSlug<T> | null> {
  try {
    const payload = await getPayload({ config: configPromise })

    const global = await payload.findGlobal({
      slug,
      depth,
      overrideAccess: true,
    })

    return global
  } catch (error) {
    // Retorna null silenciosamente se o banco não estiver disponível ou a tabela ainda não existir
    return null
  }
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the slug
 */
export const getCachedGlobal = <T extends Global>(slug: T, depth = 0) =>
  unstable_cache(
    async () => {
      try {
        return await getGlobal<T>(slug, depth)
      } catch {
        return null
      }
    },
    [slug],
    {
      tags: [`global_${slug}`],
    },
  )
