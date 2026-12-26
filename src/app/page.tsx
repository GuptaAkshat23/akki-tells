import SiteHeader from '@/components/SiteHeader'
import { prisma } from '@/lib/prisma'
import { excerpt, formatDate } from '@/lib/utils'
import Link from 'next/link'

export const revalidate = 0

export default async function HomePage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, title: true, slug: true, body: true, createdAt: true },
  })

  return (
    <>
      <SiteHeader home />
      <main className="container">
        {posts.length === 0 ? (
          <p className="empty-state">nothing here yet.</p>
        ) : (
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post.id} className="post-item">
                <Link href={`/post/${post.slug}`} className="post-link">
                  <div className="post-meta">{formatDate(post.createdAt)}</div>
                  <div>
                    <h2 className="post-title-list">{post.title}</h2>
                    {post.body && (
                      <p className="post-excerpt">{excerpt(post.body)}</p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  )
}
