// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WasteSmart AI - Intelligent Waste Management for Nigeria',
  description: 'Upload a photo of your waste and get instant AI-powered recommendations for recycling, disposal, and business opportunities.',
  keywords: 'waste management, recycling, Nigeria, AI, sustainability, environment',
  authors: [{ name: 'WasteSmart AI Team' }],
  creator: 'WasteSmart AI',
  publisher: 'WasteSmart AI',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: '/',
    title: 'WasteSmart AI - Intelligent Waste Management for Nigeria',
    description: 'Upload a photo of your waste and get instant AI-powered recommendations for recycling, disposal, and business opportunities.',
    siteName: 'WasteSmart AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WasteSmart AI - Intelligent Waste Management for Nigeria',
    description: 'Upload a photo of your waste and get instant AI-powered recommendations for recycling, disposal, and business opportunities.',
    creator: '@wastesmartai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        inter.className
      )}>
        <div className="relative flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
        </div>
        <Toaster />
      </body>
    </html>
  )
}
