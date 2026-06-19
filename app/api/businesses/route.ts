import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getServer() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 60)
}

export async function GET() {
  const sb = getServer()
  const { data, error } = await sb
    .from('businesses')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ businesses: data })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { name, category, neighborhood, instagram_url, description, offer } = body

  if (!name || !category || !neighborhood || !description || !offer) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const sb = getServer()

  const baseSlug = slugify(name)
  const { data: existing } = await sb
    .from('businesses')
    .select('slug')
    .like('slug', `${baseSlug}%`)

  let slug = baseSlug
  if (existing && existing.length > 0) {
    slug = `${baseSlug}-${Date.now()}`
  }

  const { error } = await sb.from('businesses').insert({
    name,
    slug,
    category,
    neighborhood,
    instagram_url: instagram_url || null,
    description,
    offer,
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true, slug })
}
