import { NextRequest, NextResponse } from 'next/server'
import { isAuthed } from '@/lib/auth'

export async function GET(req: NextRequest) {
  if (isAuthed(req)) return NextResponse.json({ ok: true })
  return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
}
