import SiteHeader from '@/components/SiteHeader'
import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container reading not-found">
        <h1 className="post-title-single">nothing out here.</h1>
        <p>this page doesn&apos;t exist, or it was taken down.</p>
        <Link href="/" className="back-link">← all posts</Link>
      </main>
    </>
  )
}
