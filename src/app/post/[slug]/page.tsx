import SiteHeader from '@/components/SiteHeader'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const revalidate = 0

interface Props {
  params: Promise<{ slug: string }>
}

// Non-English slugs arrive percent-encoded.
function decodeSlug(slug: string): string | null {
  try {
    return decodeURIComponent(slug)
  } catch {
    return null
  }
}

export default async function PostPage({ params }: Props) {
  const slug = decodeSlug((await params).slug)
  const post = slug && (await prisma.post.findUnique({ where: { slug } }))
  if (!post) notFound()

  return (
    <>
      <SiteHeader />
      <main className="container reading">
        <article>
          <Link href="/" className="back-link">← all posts</Link>
          <h1 className="post-title-single">{post.title}</h1>
          <p className="post-meta">
            {formatDate(post.createdAt)}
            {post.updatedAt > post.createdAt ? ' · edited' : ''}
          </p>
          <div className="post-body">{post.body}</div>
        </article>
      </main>
    </>
  )
}
