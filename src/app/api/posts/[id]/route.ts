import { NextRequest, NextResponse } from 'next/server'
import { isAuthed } from '@/lib/auth'
import { readPostInput, saveWithSlug } from '@/lib/posts'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/utils'

interface Params {
  params: Promise<{ id: string }>
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const post = await prisma.post.findUnique({ where: { id } })
  if (!post) return NextResponse.json({ error: 'not found' }, { status: 404 })
  return NextResponse.json(post)
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!isAuthed(req))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const input = await readPostInput(req)
  if (!input)
    return NextResponse.json({ error: 'title and body are required' }, { status: 400 })

  const { id } = await params
  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) return NextResponse.json({ error: 'not found' }, { status: 404 })

  const update = (slug: string) =>
    prisma.post.update({ where: { id }, data: { ...input, slug } })

  // Keep the post's address unless the new title really gives a different one.
  // Older posts can have an empty slug, which saving repairs.
  const keepSlug = existing.slug && slugify(input.title) === slugify(existing.title)
  const post = keepSlug ? await update(existing.slug) : await saveWithSlug(input.title, update)
  return NextResponse.json(post)
}

export async function DELETE(req: NextRequest, { params }: Params) {
  if (!isAuthed(req))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { id } = await params
  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) return NextResponse.json({ error: 'not found' }, { status: 404 })

  await prisma.post.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
