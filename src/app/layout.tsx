import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pacman Google - Play Pacman Game Online | Free Pacman Challenge',
  description: 'Play the best Pacman Google game online! Experience the classic Pacman arcade game with modern graphics. Perfect for Google search users looking for Pacman games. Free to play!',
  keywords: 'Pacman Google, Pacman Game, Google Pacman, Play Pacman, Free Pacman Game, Pacman Online, Classic Pacman, Arcade Games',
  authors: [{ name: 'Pacman Google Game' }],
  openGraph: {
    title: 'Pacman Google - Play Free Online Pacman Game',
    description: 'Experience the ultimate Pacman Google game! Play classic Pacman with modern twists. Perfect for Google search traffic and gaming enthusiasts.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pacman Google - Free Online Game',
    description: 'Play the best Pacman Google game online. Classic arcade action optimized for Google search!',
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://pacmangoogle.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-0655543ERQ"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0655543ERQ');
          `}
        </Script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
