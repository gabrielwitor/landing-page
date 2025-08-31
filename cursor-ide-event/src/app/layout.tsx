import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import LayoutWrapper from "@/components/ui/layout-wrapper"
import ThemeProvider from "@/components/ui/theme-provider"

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Integrando IA no ambiente de desenvolvimento",
  description: "Evento sobre o Cursor IDE, um editor de código revolucionário que combina VS Code com inteligência artificial para desenvolvimento mais eficiente.",
  keywords: ["Cursor IDE", "programação", "IA", "desenvolvimento", "evento", "workshop"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geist.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  )
}
