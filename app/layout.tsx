import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "The Gentleman's Atelier — Luxury Barbershop",
  description:
    'Crafting confidence since 1998. Luxury haircuts, classic shaves, and beard design by master barbers. Book your appointment at The Gentleman\u2019s Atelier.',
  generator: 'v0.app',
  openGraph: {
    title: "The Gentleman's Atelier — Luxury Barbershop",
    description:
      'Crafting confidence since 1998. Luxury haircuts, classic shaves, and beard design by master barbers.',
    type: 'website',
    images: [{ url: '/images/hero.png', width: 1200, height: 630, alt: "The Gentleman's Atelier barbershop interior" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "The Gentleman's Atelier — Luxury Barbershop",
    description: 'Crafting confidence since 1998.',
    images: ['/images/hero.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#0E0E0E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
