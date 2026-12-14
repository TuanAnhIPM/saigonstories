import type { Metadata } from 'next'
import { Playfair_Display, Inter, Great_Vibes } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { tourLinks } from '@/lib/tours'
import Footer from '@/components/Footer'
import FloatingButtons from '@/components/FloatingButtons'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
})

export const metadata: Metadata = {
  title: "Saigon's Stories — Food, History & Culture Tours",
  description:
    "Authentic scooter food tours, history & culture tours through Saigon's hidden streets. English-speaking guides, free hotel pickup, real local experiences.",
  keywords: ['Saigon food tour', 'Ho Chi Minh City tour', 'Vietnam scooter tour', 'street food tour', 'history tour Saigon'],
  openGraph: {
    title: "Saigon's Stories — ride · taste · explore",
    description: 'Experience Saigon from the back of a scooter. Authentic food, history and culture tours led by passionate local guides.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${greatVibes.variable}`}>
      <body className="antialiased">
        <Navbar tourDropdown={tourLinks} />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  )
}
