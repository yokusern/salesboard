'use client'
import { useState, useEffect } from 'react'
import { Lead, Platform, Status } from '@/lib/types'

interface Props {
  initial?: Lead | null
  onSave: (data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => void
  onClose: () => void
}

const PLATFORMS: Platform[] = ['linkedin', 'x', 'coconala', 'lancers', 'email', 'other']
const PLATFORM_LABELS: Record<Platform, string> = {
  linkedin: 'LinkedIn', x: 'X', coconala: 'ココナラ', lancers: 'ランサーズ', email: 'メール', other: 'その他',
}
const PRODUCTS = ['ProposalHub', 'BuildFlow AI', 'LP制作', 'GAS自動化', 'その他']

export default function LeadForm({ initial, onSave, onClose }: Props) {
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState<Platform>('linkedin')
  const [profileUrl, setProfileUrl] = useState('')
  const [product, setProduct] = useState('LP制作')
  const [customProduct, setCustomProduct] = useState('')
  const [memo, setMemo] = useState('')

  useEffect(() => {
    if (initial) {
      setName(initial.name)
      setPlatform(initial.platform)
      setProfileUrl(initial.profileUrl)
      if (PRODUCTS.includes(initial.product)) {
        setProduct(initial.product)
      } else {
        setProduct('その他')
        setCustomProduct(initial.product)
      }
      setMemo(initial.memo)
    }
  }, [initial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      name: name.trim(),
      platform,
      profileUrl: profileUrl.trim(),
      product: product === 'その他' ? customProduct.trim() : product,
      status: (initial?.status ?? 'new') as Status,
      memo: memo.trim(),
    })
  }

  const fieldStyle = { width: '100%', background: '#27272a', border: '1px solid #3f3f46', borderRadius: 8, padding: '8px 12px', color: '#e4e4e7', fontSize: 14, outline: 'none' }
  const labelStyle = { fontSize: 12, color: '#71717a', marginBottom: 4, display: 'block' }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }} onClick={onClose}>
      <form onSubmit={handleSubmit} style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 12, padding: 28, width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 16 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{initial ? '営業先を編集' : '営業先を追加'}</div>

        <div>
          <label style={labelStyle}>名前・会社名 *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} style={fieldStyle} placeholder="田中建設 / 鈴木さん" />
        </div>

        <div>
          <label style={labelStyle}>プラットフォーム</label>
          <select value={platform} onChange={(e) => setPlatform(e.target.value as Platform)} style={fieldStyle}>
            {PLATFORMS.map((p) => <option key={p} value={p}>{PLATFORM_LABELS[p]}</option>)}
          </select>
        </div>

        <div>
          <label style={labelStyle}>プロフィールURL（任意）</label>
          <input value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} style={fieldStyle} placeholder="https://..." />
        </div>

        <div>
          <label style={labelStyle}>営業内容</label>
          <select value={product} onChange={(e) => setProduct(e.target.value)} style={fieldStyle}>
            {PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          {product === 'その他' && (
            <input value={customProduct} onChange={(e) => setCustomProduct(e.target.value)} style={{ ...fieldStyle, marginTop: 8 }} placeholder="自由入力" />
          )}
        </div>

        <div>
          <label style={labelStyle}>メモ（任意）</label>
          <textarea value={memo} onChange={(e) => setMemo(e.target.value)} style={{ ...fieldStyle, minHeight: 72, resize: 'vertical' }} placeholder="気になった点、次のアクションなど" />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 4 }}>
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
