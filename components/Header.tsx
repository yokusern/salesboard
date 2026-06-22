'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAuth } from '@/hooks/useAuth'

export default function Header() {
  const { user } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut(auth)
    router.push('/auth')
  }

  return (
    <header style={{ borderBottom: '1px solid #27272a', padding: '0 24px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#09090b' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, color: '#f97316', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          SalesBoard
        </Link>
        <Link href="/" style={{ fontSize: 13, color: '#a1a1aa', textDecoration: 'none' }}>営業リスト</Link>
        <Link href="/templates" style={{ fontSize: 13, color: '#a1a1aa', textDecoration: 'none' }}>定型文</Link>
      </div>
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 12, color: '#52525b' }}>{user.displayName}</span>
          <button onClick={handleSignOut} style={{ fontSize: 12, color: '#52525b', background: 'none', border: 'none', cursor: 'pointer' }}>
            ログアウト
          </button>
        </div>
      )}
    </header>
  )
}
