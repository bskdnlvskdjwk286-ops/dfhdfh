import type React from "react"
import { Geist, Manrope } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <head>
        <script src="/main.js"></script>
      </head>
      <body className="font-sans">
        <Header />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
