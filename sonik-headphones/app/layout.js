import './globals.css'

export const metadata = {
  title: 'Sonik - Premium Headphones',
  description: 'Experience audio like never before with Sonik premium headphones',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
