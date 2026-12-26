import type { Metadata, Viewport } from 'next'
import { Mukta, Rozha_One } from 'next/font/google'
import './globals.css'

// Both cover Devanagari as well as Latin, so Hindi posts match the rest.
const display = Rozha_One({ weight: '400', subsets: ['latin', 'devanagari'], variable: '--font-display' })
const text = Mukta({ weight: ['400', '500', '600'], subsets: ['latin', 'devanagari'], variable: '--font-text' })

export const metadata: Metadata = {
  title: 'akki-tells',
  description: 'thoughts, notes, things',
}

export const viewport: Viewport = {
  themeColor: '#22223b',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
        <footer className="site-footer">
          <div className="container">akshat&apos;s corner of the internet</div>
        </footer>
      </body>
    </html>
  )
}
