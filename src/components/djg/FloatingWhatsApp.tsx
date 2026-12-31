'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside
      aria-label="Botão flutuante para contato direto"
      className="fixed bottom-6 right-6 z-50 flex items-center"
    >
      <TooltipProvider delayDuration={150}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              asChild
              size="icon"
              className="relative size-14 sm:size-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-2xl shadow-emerald-950/50 transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 [&_svg:not([class*='size-'])]:size-7 sm:[&_svg:not([class*='size-'])]:size-8"
            >
              <a
                href="https://wa.me/5563992651933?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20DJG%20Engenharia%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp com a DJG Engenharia"
              >
                <svg className="size-7 sm:size-8 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M12.031 2C6.495 2 2 6.494 2 12.029c0 1.954.557 3.864 1.614 5.518L2 22l4.613-1.579a9.97 9.97 0 005.418 1.579h.004c5.535 0 10.029-4.495 10.029-10.03 0-2.68-1.043-5.197-2.937-7.091A9.957 9.957 0 0012.031 2zm0 18.36a8.318 8.318 0 01-4.242-1.16l-.304-.18-3.155 1.08.846-3.076-.198-.315a8.314 8.314 0 01-1.278-4.38c0-4.604 3.746-8.35 8.353-8.35a8.293 8.293 0 015.908 2.447 8.296 8.296 0 012.443 5.903c0 4.605-3.748 8.35-8.351 8.35zm4.577-6.242c-.251-.126-1.483-.732-1.713-.815-.23-.084-.397-.126-.564.126-.168.251-.649.815-.796.983-.146.167-.293.188-.544.063-.251-.126-1.06-.391-2.02-1.246-.747-.666-1.252-1.489-1.398-1.74-.147-.251-.016-.387.11-.512.112-.113.251-.293.376-.439.126-.147.168-.251.251-.418.084-.168.042-.314-.021-.44-.063-.125-.565-1.36-.774-1.862-.204-.49-.412-.423-.565-.431l-.481-.008c-.168 0-.44.063-.67.314-.23.251-.879.858-.879 2.093s.9 2.428 1.025 2.595c.126.168 1.77 2.702 4.288 3.79.6.259 1.068.414 1.433.53.603.191 1.152.164 1.585.1 0.484-.072 1.483-.607 1.693-1.193.21-.586.21-1.088.147-1.193-.063-.105-.23-.168-.481-.293z" />
                </svg>
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            sideOffset={12}
            className="hidden sm:block rounded-sm bg-[#0c0d10]/90 text-white text-xs font-medium shadow-xl border border-white/10 backdrop-blur-md"
          >
            Falar no WhatsApp
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </aside>
  )
}
