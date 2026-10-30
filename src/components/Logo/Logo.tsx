import clsx from 'clsx'
import Image from 'next/image'
import React from 'react'

interface Props {
  className?: string
  priority?: 'auto' | 'high' | 'low'
  showText?: boolean
}

export const Logo: React.FC<Props> = ({
  className,
  priority = 'auto',
  showText = false,
}) => {
  return (
    <div className={clsx('inline-flex items-center select-none', className)}>
      <div className="relative w-11 h-11 flex-shrink-0 overflow-hidden rounded-sm">
        <Image
          src="/images/stitch/logo_stitch.png"
          alt="DJG Engenharia"
          fill
          priority={priority === 'high'}
          className="object-contain"
          sizes="44px"
        />
      </div>
      {showText && (
        <span className="font-headline text-lg sm:text-xl font-bold uppercase tracking-wider text-white ml-3">
          DJG
        </span>
      )}
    </div>
  )
}
