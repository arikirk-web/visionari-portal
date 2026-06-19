import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { password } = await req.json()
  const correct = process.env.CREATOR_PASSWORD || 'growthmindset26'

  if (password === correct) {
    return NextResponse.json({ ok: true })
  }
  return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
}
