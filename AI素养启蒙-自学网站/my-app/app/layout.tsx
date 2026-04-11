import type { Metadata } from 'next'
import { Noto_Sans_SC } from 'next/font/google'
import './globals.css'
import { AIChatWidget } from '@/components/ai-assistant'
import { ErrorBoundary } from '@/components/ErrorBoundary'

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-noto-sans-sc',
})

export const metadata: Metadata = {
  title: 'AI素养启蒙计划 - 中学生自学平台',
  description: '超越"我问你答"，学会用AI创造、研究、管理、自动化。12-13岁中学生零门槛自学AI的完整课程。',
  keywords: ['AI教育', '中学生', '编程入门', '人工智能', '自学平台', 'Vibe Coding'],
  authors: [{ name: 'AI素养启蒙计划' }],
  openGraph: {
    title: 'AI素养启蒙计划 - 中学生自学平台',
    description: '12周课程，从AI小白到AI创造者',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className={`${notoSansSC.variable} font-sans`}>
        <ErrorBoundary>
          <div className="bg-animation" />
          {children}
          <AIChatWidget />
        </ErrorBoundary>
      </body>
    </html>
  )
}
