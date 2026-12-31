'use client'

import type { PayloadAdminBarProps, PayloadMeUser } from '@payloadcms/admin-bar'

import { cn } from '@/utilities/ui'
import { useSelectedLayoutSegments } from 'next/navigation'
import { PayloadAdminBar } from '@payloadcms/admin-bar'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

import './index.css'

import { getClientSideURL } from '@/utilities/getURL'

type DedupedFetch = typeof fetch & { __me_deduped?: boolean }

// Deduplicação de requisições /api/users/me (otimização de network)
// Evita que o PayloadAdminBar dispare duas requisições idênticas simultâneas na montagem
if (typeof window !== 'undefined') {
  const originalFetch = window.fetch
  let meInFlight: Promise<Response> | null = null

  if (!(originalFetch as DedupedFetch).__me_deduped) {
    const dedupedFetch = async function (this: unknown, ...args: Parameters<typeof originalFetch>) {
      const url =
        typeof args[0] === 'string'
          ? args[0]
          : args[0] instanceof Request
            ? args[0].url
            : ''

      if (url.includes('/users/me')) {
        if (meInFlight) {
          return meInFlight.then((res) => res.clone())
        }

        meInFlight = originalFetch
          .apply(this, args)
          .then((res) => {
            setTimeout(() => {
              meInFlight = null
            }, 3000)
            return res
          })
          .catch((err) => {
            meInFlight = null
            throw err
          })

        return meInFlight.then((res) => res.clone())
      }

      return originalFetch.apply(this, args)
    }

    ;(dedupedFetch as DedupedFetch).__me_deduped = true
    window.fetch = dedupedFetch
  }
}

const baseClass = 'admin-bar'

const collectionLabels = {
  pages: {
    plural: 'Pages',
    singular: 'Page',
  },
  posts: {
    plural: 'Posts',
    singular: 'Post',
  },
  projects: {
    plural: 'Projects',
    singular: 'Project',
  },
}

const Title: React.FC = () => <span>Dashboard</span>

export const AdminBar: React.FC<{
  adminBarProps?: PayloadAdminBarProps
}> = (props) => {
  const { adminBarProps } = props || {}
  const segments = useSelectedLayoutSegments()
  const [show, setShow] = useState(false)
  const collection = (
    collectionLabels[segments?.[1] as keyof typeof collectionLabels] ? segments[1] : 'pages'
  ) as keyof typeof collectionLabels
  const router = useRouter()

  const onAuthChange = React.useCallback((user: PayloadMeUser) => {
    setShow(Boolean(user?.id))
  }, [])

  return (
    <div
      className={cn(baseClass, 'py-2 bg-black text-white', {
        block: show,
        hidden: !show,
      })}
    >
      <div className="container">
        <PayloadAdminBar
          {...adminBarProps}
          className="py-2 text-white"
          classNames={{
            controls: 'font-medium text-white',
            logo: 'text-white',
            user: 'text-white',
          }}
          cmsURL={getClientSideURL()}
          collectionSlug={collection}
          collectionLabels={{
            plural: collectionLabels[collection]?.plural || 'Pages',
            singular: collectionLabels[collection]?.singular || 'Page',
          }}
          logo={<Title />}
          onAuthChange={onAuthChange}
          onPreviewExit={() => {
            fetch('/next/exit-preview').then(() => {
              router.push('/')
              router.refresh()
            })
          }}
          style={{
            backgroundColor: 'transparent',
            padding: 0,
            position: 'relative',
            zIndex: 'unset',
          }}
        />
      </div>
    </div>
  )
}
