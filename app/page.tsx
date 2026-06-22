'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuth } from '@/hooks/useAuth'
import { Lead, Status, PLATFORM_LABELS, Platform } from '@/lib/types'
import Header from '@/components/Header'
import LeadRow from '@/components/LeadRow'
import LeadForm from '@/components/LeadForm'
import Summary from '@/components/Summary'

const PLATFORMS: (Platform | 'all')[] = ['all', 'linkedin', 'x', 'coconala', 'lancers', 'email', 'other']

export default function MainPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [filter, setFilter] = useState<Platform | 'all'>('all')
  const [showForm, setShowForm] = useState(false)
  const [editTarget, setEditTarget] = useState<Lead | null>(null)

  useEffect(() => {
    if (!loading && !user) router.push('/auth')
  }, [user, loading, router])

  useEffect(() => {
    if (!user) return
    const q = query(collection(db, 'sb_users', user.uid, 'leads'), orderBy('createdAt', 'desc'))
    return onSnapshot(q, (snap) => {
      setLeads(snap.docs.map((d) => {
        const data = d.data()
        return {
          id: d.id,
          name: data.name ?? '',
          platform: data.platform ?? 'other',
          profileUrl: data.profileUrl ?? '',
          product: data.product ?? '',
          status: data.status ?? 'new',
          memo: data.memo ?? '',
          createdAt: data.createdAt?.toDate().toISOString() ?? new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate().toISOString() ?? new Date().toISOString(),
        } as Lead
      }))
    })
  }, [user])

  const handleSave = async (data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return
    if (editTarget) {
      await updateDoc(doc(db, 'sb_users', user.uid, 'leads', editTarget.id), { ...data, updatedAt: serverTimestamp() })
    } else {
      await addDoc(collection(db, 'sb_users', user.uid, 'leads'), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() })
    }
    setShowForm(false)
    setEditTarget(null)
  }

  const handleStatusChange = async (id: string, status: Status) => {
    if (!user) return
    await updateDoc(doc(db, 'sb_users', user.uid, 'leads', id), { status, updatedAt: serverTimestamp() })
  }

  const handleDelete = async (id: string) => {
    if (!user || !confirm('削除しますか？')) return
    await deleteDoc(doc(db, 'sb_users', user.uid, 'leads', id))
  }

  const handleEdit = (lead: Lead) => {
    setEditTarget(lead)
    setShowForm(true)
  }

  const filtered = filter === 'all' ? leads : leads.filter((l) => l.platform === filter)

  if (loading || !user) return null

  return (
    <>
      <Header />
      <main style={{ padding: '28px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <Summary leads={leads} />

        {/* Filter + Add button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => setFilter(p)}
                style={{
                  padding: '5px 14px',
                  borderRadius: 20,
                  border: 'none',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: filter === p ? '#f97316' : '#27272a',
                  color: filter === p ? '#fff' : '#a1a1aa',
                  transition: 'all 0.15s',
                }}
              >
                {PLATFORM_LABELS[p]}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setEditTarget(null); setShowForm(true) }}
            style={{ padding: '8px 20px', background: '#f97316', border: 'none', borderRadius: 8, color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
          >
            + 営業先を追加
          </button>
        </div>

        {/* Lead table */}
        <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #27272a' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#18181b', borderBottom: '1px solid #27272a' }}>
                {['名前・会社', 'プラットフォーム', '営業内容', 'ステータス', 'メモ', ''].map((h) => (
                  <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, color: '#52525b', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#3f3f46', fontSize: 14 }}>
                    営業先を追加してください
                  </td>
                </tr>
              ) : (
                filtered.map((lead) => (
                  <LeadRow
                    key={lead.id}
                    lead={lead}
                    onStatusChange={handleStatusChange}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 40, borderTop: '1px solid #27272a', paddingTop: 24, display: 'flex', gap: 20, justifyContent: 'center' }}>
          <a href="https://x.com/Yoko_ai_dev" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#52525b', textDecoration: 'none' }}>X (Twitter)</a>
          <a href="https://note.com/yoko_ai_logic" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#52525b', textDecoration: 'none' }}>note</a>
          <a href="https://yokoportofolio.vercel.app" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#52525b', textDecoration: 'none' }}>Portfolio</a>
          <p style={{ fontSize: 12, color: '#3f3f46', margin: 0 }}>© 2026 YO-KO</p>
        </div>
      </main>

      {showForm && (
        <LeadForm
          initial={editTarget}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditTarget(null) }}
        />
      )}
    </>
  )
}
