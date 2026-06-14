import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zoom Recording Compliance Checker',
  description: 'Ensure your Zoom and Teams recordings meet legal requirements. AI-powered compliance scanning for consent, data retention, and privacy violations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b41fe15d-8da3-4558-a02b-68a54ed5a6c9"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
