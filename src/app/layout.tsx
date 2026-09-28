import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" })

export const metadata: Metadata = {
  title: {
    default: "Chris Davis — Software Engineer",
    template: "%s | Chris Davis",
  },
  description: "Software engineer specializing in full-stack development, cloud architecture, and developer tooling.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-background antialiased">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-12">{children}</main>
        <Footer />
      </body>
    </html>
  )
}