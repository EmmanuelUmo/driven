import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Driven — Making Relevance Common',
  description: 'Driven helps brands communicate their essence unlocking influence, growth, and profitability. The brand communication operating system for modern businesses.',
  generator: 'Driven',
  keywords: ['brand communication', 'brand strategy', 'SaaS', 'brand audit', 'messaging', 'brand relevance'],
  authors: [{ name: 'Driven' }],
  openGraph: {
    title: 'Driven — Making Relevance Common',
    description: 'Driven helps brands communicate their essence unlocking influence, growth, and profitability.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Driven — Making Relevance Common',
    description: 'Driven helps brands communicate their essence unlocking influence, growth, and profitability.',
  },
  icons: {
    icon: '/images/driven-logo.png',
    apple: '/images/driven-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
