import { Prisma } from '@prisma/client'
import { slugify } from './utils'

export async function readPostInput(req: Request): Promise<{ title: string; body: string } | null> {
  const data = await req.json().catch(() => null)
  if (typeof data?.title !== 'string' || typeof data?.body !== 'string') return null
  const title = data.title.trim()
  const body = data.body.trim()
  return title && body ? { title, body } : null
}

// Saves with the title's slug, or with a suffixed one if another post already has it.
export async function saveWithSlug<T>(title: string, save: (slug: string) => Promise<T>): Promise<T> {
  const slug = slugify(title)
  try {
    return await save(slug)
  } catch (err) {
    const taken = err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002'
    if (!taken) throw err
    return save(`${slug}-${Date.now()}`)
  }
}
