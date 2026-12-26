import Link from 'next/link'
import Scene from './Scene'

export default function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className={home ? 'site-header site-header-home' : 'site-header'}>
      <Scene />
      <div className="container">
        {home ? (
          <>
            <h1 className="site-title">akki-tells</h1>
            <p className="site-desc">thoughts, notes, things</p>
          </>
        ) : (
          <Link className="site-title" href="/">akki-tells</Link>
        )}
      </div>
    </header>
  )
}
