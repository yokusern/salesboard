'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuth } from '@/hooks/useAuth'
import { Template } from '@/lib/types'
import Header from '@/components/Header'
import TemplateForm from '@/components/TemplateForm'
import CopyButton from '@/components/CopyButton'

const PLATFORM_LABELS: Record<string, string> = {
  linkedin: 'LinkedIn', x: 'X', coconala: 'ココナラ', lancers: 'ランサーズ', email: 'メール', other: 'その他',
}

export default function TemplatesPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [templates, setTemplates] = useState<Template[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editTarget, setEditTarget] = useState<Template | null>(null)

  useEffect(() => {
    if (!loading && !user) router.push('/auth')
  }, [user, loading, router])

  useEffect(() => {
    if (!user) return
    const q = query(collection(db, 'sb_users', user.uid, 'templates'), orderBy('createdAt', 'asc'))
    return onSnapshot(q, (snap) => {
      setTemplates(snap.docs.map((d) => {
        const data = d.data()
        return {
          id: d.id,
          name: data.name ?? '',
          platform: data.platform ?? 'other',
          content: data.content ?? '',
          createdAt: data.createdAt?.toDate().toISOString() ?? '',
        } as Template
      }))
    })
  }, [user])

  const handleSave = async (data: Omit<Template, 'id' | 'createdAt'>) => {
    if (!user) return
    if (editTarget) {
      await updateDoc(doc(db, 'sb_users', user.uid, 'templates', editTarget.id), data)
    } else {
      await addDoc(collection(db, 'sb_users', user.uid, 'templates'), { ...data, createdAt: serverTimestamp() })
    }
    setShowForm(false)
    setEditTarget(null)
  }

  const handleDelete = async (id: string) => {
    if (!user || !confirm('削除しますか？')) return
    await deleteDoc(doc(db, 'sb_users', user.uid, 'templates', id))
  }

  if (loading || !user) return null

  return (
    <>
      <Header />
      <main style={{ padding: '28px 24px', maxWidth: 860, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h1 style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>定型文管理</h1>
          <button
            onClick={() => { setEditTarget(null); setShowForm(true) }}
            style={{ padding: '8px 20px', background: '#f97316', border: 'none', borderRadius: 8, color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
          >
            + 定型文を追加
          </button>
        </div>

        {templates.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#3f3f46', fontSize: 14 }}>
            定型文を追加してください
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {templates.map((t) => (
              <div key={t.id} style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 10, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</span>
                    <span style={{ fontSize: 11, background: '#27272a', color: '#a1a1aa', borderRadius: 4, padding: '2px 8px' }}>
                      {PLATFORM_LABELS[t.platform] ?? t.platform}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <CopyButton text={t.content} />
                    <button onClick={() => { setEditTarget(t); setShowForm(true) }} style={{ fontSize: 12, color: '#a1a1aa', background: 'none', border: 'none', cursor: 'pointer' }}>編集</button>
                    <button onClick={() => handleDelete(t.id)} style={{ fontSize: 12, color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}>削除</button>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: '#71717a', margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{t.content}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <TemplateForm
          initial={editTarget}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditTarget(null) }}
        />
      )}
    </>
  )
}
