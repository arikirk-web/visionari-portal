import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getServer() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function GET() {
  const sb = getServer()
  const { data, error } = await sb
    .from('creator_signups')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ signups: data })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { business_id, business_slug, business_name, creator_name, email, instagram_handle } = body

  if (!business_slug || !business_name || !creator_name || !email || !instagram_handle) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const sb = getServer()
  const { error } = await sb.from('creator_signups').insert({
    business_id: business_id || null,
    business_slug,
    business_name,
    creator_name,
    email,
    instagram_handle,
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  const businessSlug = searchParams.get('business_slug')
  const all = searchParams.get('all')

  const sb = getServer()

  if (id) {
    const { error } = await sb.from('creator_signups').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  } else if (businessSlug && all === 'true') {
    const { error } = await sb.from('creator_signups').delete().eq('business_slug', businessSlug)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  } else {
    return NextResponse.json({ error: 'Provide id or business_slug+all' }, { status: 400 })
  }

  return NextResponse.json({ ok: true })
}
