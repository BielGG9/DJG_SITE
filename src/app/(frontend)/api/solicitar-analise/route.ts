import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { nome, whatsapp, condominio, faseObra, projetoReferencia } = body

    if (!nome || typeof nome !== 'string' || !nome.trim()) {
      return NextResponse.json({ error: 'Nome é obrigatório.' }, { status: 400 })
    }

    if (!whatsapp || typeof whatsapp !== 'string' || !whatsapp.trim()) {
      return NextResponse.json({ error: 'WhatsApp / Telefone é obrigatório.' }, { status: 400 })
    }

    if (!condominio || typeof condominio !== 'string' || !condominio.trim()) {
      return NextResponse.json({ error: 'Condomínio ou lote é obrigatório.' }, { status: 400 })
    }

    const payload = await getPayload({ config })

    const novoLead = await payload.create({
      collection: 'leads',
      data: {
        nome: nome.trim().slice(0, 150),
        whatsapp: whatsapp.trim().slice(0, 40),
        condominio: condominio.trim().slice(0, 150),
        faseObra: faseObra || 'Apenas o lote / terreno',
        projetoReferencia: projetoReferencia ? String(projetoReferencia).slice(0, 150) : undefined,
        status: 'novo',
      },
    })

    return NextResponse.json({
      success: true,
      id: novoLead.id,
      message: 'Solicitação técnica registrada com sucesso na diretoria DJG.',
    })
  } catch (error) {
    console.error('Erro ao registrar lead:', error)
    return NextResponse.json(
      { error: 'Não foi possível registrar a solicitação no momento. Tente novamente mais tarde.' },
      { status: 500 }
    )
  }
}
