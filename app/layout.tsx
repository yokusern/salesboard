import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/hooks/useAuth'

export const metadata: Metadata = {
  metadataBase: new URL('https://salesboard-tau.vercel.app'),
  title: 'SalesBoard — 営業リスト管理',
  description: '営業先の管理・ステータスのワンタッチ記録・定型文保存。シンプルな営業リスト管理ツール。',
  openGraph: {
    title: 'SalesBoard — 営業リスト管理',
    description: '「誰に・何の営業を・結果どうだったか」が一覧で見える。ワンタッチでOK/NG記録。',
    url: 'https://salesboard-tau.vercel.app',
    siteName: 'SalesBoard',
    locale: 'ja_JP',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
