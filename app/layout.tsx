import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'Admexo Viper Lead Engine — 30 Leads In 30 Days',
  description: 'Unlock the AI-powered system that fills your calendar with $1K–$18K clients and helps you build a consistent $2M business.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://admexo.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--bg-border)',
            },
          }}
        />
      </body>
    </html>
  )
}
