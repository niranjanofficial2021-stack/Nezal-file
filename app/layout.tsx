import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Fonts
const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

// ✅ Updated site metadata
export const metadata: Metadata = {
  title: 'Rawd Productions',
  description: 'Where creativity meets timeless style.',
  generator: 'Rawd Productions',
  icons: {
    icon: '/icon.ico', // Make sure your favicon file is in /public
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-black text-white">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
