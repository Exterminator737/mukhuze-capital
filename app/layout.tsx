export const metadata = {
  title: 'Financial Consulting Firm',
  description: 'Professional financial consulting services',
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
