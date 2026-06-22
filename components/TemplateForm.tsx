'use client'
import { useState, useEffect } from 'react'
import { Template } from '@/lib/types'

const PLATFORMS = ['linkedin', 'x', 'coconala', 'lancers', 'email', 'other']
const PLATFORM_LABELS: Record<string, string> = {
  linkedin: 'LinkedIn', x: 'X', coconala: 'ココナラ', lancers: 'ランサーズ', email: 'メール', other: 'その他',
}

interface Props {
  initial?: Template | null
  onSave: (data: Omit<Template, 'id' | 'createdAt'>) => void
  onClose: () => void
}

export default function TemplateForm({ initial, onSave, onClose }: Props) {
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState('linkedin')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (initial) {
      setName(initial.name)
      setPlatform(initial.platform)
      setContent(initial.content)
    }
  }, [initial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ name: name.trim(), platform, content: content.trim() })
  }

  const fieldStyle = { width: '100%', background: '#27272a', border: '1px solid #3f3f46', borderRadius: 8, padding: '8px 12px', color: '#e4e4e7', fontSize: 14, outline: 'none' }
  const labelStyle = { fontSize: 12, color: '#71717a', marginBottom: 4, display: 'block' }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }} onClick={onClose}>
      <form onSubmit={handleSubmit} style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 12, padding: 28, width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 16 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{initial ? '定型文を編集' : '定型文を追加'}</div>

        <div>
          <label style={labelStyle}>名前 *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} style={fieldStyle} placeholder="LinkedIn初回DM" />
        </div>

        <div>
          <label style={labelStyle}>プラットフォーム</label>
          <select value={platform} onChange={(e) => setPlatform(e.target.value)} style={fieldStyle}>
            {PLATFORMS.map((p) => <option key={p} value={p}>{PLATFORM_LABELS[p]}</option>)}
          </select>
        </div>

        <div>
          <label style={labelStyle}>定型文 *</label>
          <textarea required value={content} onChange={(e) => setContent(e.target.value)} style={{ ...fieldStyle, minHeight: 160, resize: 'vertical' }} placeholder="はじめまして..." />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose} style={{ padding: '8px 20px', background: '#27272a', border: 'none', borderRadius: 8, color: '#a1a1aa', cursor: 'pointer', fontSize: 14 }}>
            キャンセル
          </button>
          <button type="submit" style={{ padding: '8px 20px', background: '#f97316', border: 'none', borderRadius: 8, color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
            保存
          </button>
        </div>
      </form>
    </div>
  )
}
