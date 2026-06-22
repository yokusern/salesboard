export type Platform = 'linkedin' | 'x' | 'coconala' | 'lancers' | 'email' | 'other'
export type Status = 'new' | 'sent' | 'ok' | 'ng'

export interface Lead {
  id: string
  name: string
  platform: Platform
  profileUrl: string
  product: string
  status: Status
  memo: string
  createdAt: string
  updatedAt: string
}

export interface Template {
  id: string
  name: string
  platform: string
  content: string
  createdAt: string
}

export const PLATFORM_LABELS: Record<Platform | 'all', string> = {
  all: 'すべて',
  linkedin: 'LinkedIn',
  x: 'X',
  coconala: 'ココナラ',
  lancers: 'ランサーズ',
  email: 'メール',
  other: 'その他',
}

export const STATUS_CONFIG: Record<Status, { label: string; emoji: string; color: string; active: string }> = {
  new:  { label: '未連絡', emoji: '⬜', color: 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700', active: 'bg-zinc-600 text-white' },
  sent: { label: '送信済', emoji: '📩', color: 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700', active: 'bg-blue-700 text-white' },
  ok:   { label: 'OK',    emoji: '✅', color: 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700', active: 'bg-green-700 text-white' },
  ng:   { label: 'NG',   emoji: '❌', color: 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700', active: 'bg-red-800 text-white' },
}
