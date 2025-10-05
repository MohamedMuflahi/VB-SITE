import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'Vitabyte',
  description: "Vitabyte was founded to solve a real problem in the hospitality industry: fragmented systems that can’t scale. Since 2004, we’ve delivered enterprise-grade point-of-sale solutions that integrate payments, order management, analytics, and customer experiences — all under one platform. We help growing restaurants, groups, and franchises operate faster, smarter, and more profitably across every location and every shift.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
