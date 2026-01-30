import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FarmDirect - Fresh from Farm to Table',
  description: 'Connect directly with local farms and enjoy the freshest produce delivered to your neighborhood.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
