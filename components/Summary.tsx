'use client'
import { Lead } from '@/lib/types'

export default function Summary({ leads }: { leads: Lead[] }) {
  const now = new Date()
  const thisMonth = leads.filter((l) => {
    const d = new Date(l.createdAt)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  })

  const sent = thisMonth.filter((l) => l.status !== 'new').length
  const ok = thisMonth.filter((l) => l.status === 'ok').length
  const ng = thisMonth.filter((l) => l.status === 'ng').length
  const rate = sent > 0 ? Math.round((ok / sent) * 100) : 0

  const stats = [
    { label: '今月の営業数', value: thisMonth.length, color: '#f97316' },
    { label: '送信済み', value: sent, color: '#3b82f6' },
    { label: 'OK', value: ok, color: '#16a34a' },
    { label: 'NG', value: ng, color: '#dc2626' },
    { label: '成功率', value: `${rate}%`, color: '#a855f7' },
  ]

  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
      {stats.map((s) => (
        <div key={s.label} style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 10, padding: '16px 20px', minWidth: 120 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
          <div style={{ fontSize: 11, color: '#71717a', marginTop: 4 }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
