import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, SESSION_MAX_AGE, createSession, isCorrectPassword } from '@/lib/auth'

export async function POST(req: NextRequest) {
  if (!process.env.BLOG_PASSWORD) {
    return NextResponse.json({ error: 'BLOG_PASSWORD not set' }, { status: 500 })
  }

  const data = await req.json().catch(() => null)
  if (!isCorrectPassword(data?.password)) {
    return NextResponse.json({ error: 'wrong password' }, { status: 401 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
  res.cookies.delete('blog_authed') // old cookie that held the password itself
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.delete(SESSION_COOKIE)
  return res
}
