import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Raid Detector — Stop Server Raids Instantly',
  description: 'Monitor join patterns, message velocity, and user behavior to automatically detect and prevent coordinated Discord server attacks.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="99c1d426-421c-4489-9c7c-13b0740b9e1d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
