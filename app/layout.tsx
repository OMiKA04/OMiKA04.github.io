import type { Metadata } from "next"
import "../styles/globals.css"
import PageLoader from "@/components/PageLoader"

export const metadata: Metadata = {
  title: "Omika Dulwan | Portfolio",
  description: "Portfolio of Omika Dulwan, Computer Science undergraduate.",
  icons: { icon: "/images/hero.webp" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <PageLoader />
        {children}
      </body>
    </html>
  )
}

