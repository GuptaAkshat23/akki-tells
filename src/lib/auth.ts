import { createHash, createHmac, timingSafeEqual } from 'crypto'
import type { NextRequest } from 'next/server'

export const SESSION_COOKIE = 'blog_session'
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7 // 1 week, in seconds

function safeEqual(a: string, b: string): boolean {
  const hash = (s: string) => createHash('sha256').update(s).digest()
  return timingSafeEqual(hash(a), hash(b))
}

function sign(expires: string, password: string): string {
  return createHmac('sha256', password).update(`blog-session:${expires}`).digest('hex')
}

export function isCorrectPassword(input: unknown): boolean {
  const password = process.env.BLOG_PASSWORD
  return !!password && typeof input === 'string' && safeEqual(input, password)
}

// The cookie holds an expiry time and a signature, never the password itself.
// Changing BLOG_PASSWORD signs out every existing session.
export function createSession(): string {
  const password = process.env.BLOG_PASSWORD
  if (!password) throw new Error('BLOG_PASSWORD not set')
  const expires = String(Date.now() + SESSION_MAX_AGE * 1000)
  return `${expires}.${sign(expires, password)}`
}

export function isAuthed(req: NextRequest): boolean {
  const password = process.env.BLOG_PASSWORD
  const [expires, signature] = req.cookies.get(SESSION_COOKIE)?.value.split('.') ?? []
  if (!password || !expires || !signature) return false
  return safeEqual(signature, sign(expires, password)) && Number(expires) > Date.now()
}
