import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'Admexo Viper Lead Engine — 21 Highly Qualified Leads in 21 Days',
  description: 'Unlock the Admexo Viper Lead Engine that fills your calendar with 21 highly qualified leads in just 21 days and helps you build a consistent $5K–$15K/month business.',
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
