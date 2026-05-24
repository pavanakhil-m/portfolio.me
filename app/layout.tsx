import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'M. Pavan Akhil | Backend & AI Product Engineer',
  description: 'Software Development Engineer at Comcast building scalable backend systems, AI-powered tools, and cloud-native applications. Experience in FastAPI, Java, Kubernetes, and AI integrations.',
  keywords: ['Backend Engineer', 'AI Engineer', 'Software Developer', 'FastAPI', 'Python', 'Kubernetes', 'Machine Learning'],
  authors: [{ name: 'M. Pavan Akhil' }],
  creator: 'M. Pavan Akhil',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'M. Pavan Akhil | Backend & AI Product Engineer',
    description: 'Software Development Engineer building scalable backend systems, AI-powered tools, and cloud-native applications.',
    siteName: 'M. Pavan Akhil Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M. Pavan Akhil | Backend & AI Product Engineer',
    description: 'Software Development Engineer building scalable backend systems, AI-powered tools, and cloud-native applications.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#171717',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
