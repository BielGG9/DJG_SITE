import clsx from 'clsx'
import Image from 'next/image'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
  showText?: boolean
}

export const Logo: React.FC<Props> = ({
  className,
  priority = 'auto',
  showText = true,
}) => {
  return (
    <div className={clsx('inline-flex items-center gap-3 select-none', className)}>
      <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0 rounded-full overflow-hidden shadow-sm shadow-cyan-900/40 ring-1 ring-cyan-500/30 bg-djg-navy">
        <Image
          src="/images/djg/djg_logo.png"
          alt="DJG Engenharia"
          fill
          priority={priority === 'high'}
          className="object-cover"
          sizes="48px"
        />
      </div>
      {showText && (
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-center gap-1">
            <span className="font-extrabold text-xl sm:text-2xl tracking-wider text-white">
              DJ<span className="text-djg-cyan">G</span>
            </span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.25em] text-slate-300 uppercase mt-0.5">
            Engenharia
          </span>
        </div>
      )}
    </div>
  )
}
