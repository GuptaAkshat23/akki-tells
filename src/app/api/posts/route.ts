import { NextRequest, NextResponse } from 'next/server'
import { isAuthed } from '@/lib/auth'
import { readPostInput, saveWithSlug } from '@/lib/posts'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(posts)
}

export async function POST(req: NextRequest) {
  if (!isAuthed(req))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const input = await readPostInput(req)
  if (!input)
    return NextResponse.json({ error: 'title and body are required' }, { status: 400 })

  const post = await saveWithSlug(input.title, slug =>
    prisma.post.create({ data: { ...input, slug } })
  )
  return NextResponse.json(post, { status: 201 })
}
