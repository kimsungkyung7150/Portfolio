import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const description = "업무 시스템 개발 경력과 AI 코딩·MCP 기반 자동화, 실제 실행 검증을 활용한 개인 프로젝트 포트폴리오입니다."

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-seven-pied-70.vercel.app"),
  title: {
    default: "Software Developer · AI Automation | Portfolio",
    template: "%s | Portfolio",
  },
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "Software Developer · AI Automation | Portfolio",
    description,
    siteName: "Portfolio",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const bodyClassName = [geistSans.variable, geistMono.variable, "min-h-screen antialiased"].join(" ")

  return (
    <html lang="ko" className="dark">
      <body className={bodyClassName}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
