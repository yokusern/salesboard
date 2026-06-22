'use client'
import { Lead, Status, STATUS_CONFIG, PLATFORM_LABELS, Platform } from '@/lib/types'

interface Props {
  lead: Lead
  onStatusChange: (id: string, status: Status) => void
  onEdit: (lead: Lead) => void
  onDelete: (id: string) => void
}

export default function LeadRow({ lead, onStatusChange, onEdit, onDelete }: Props) {
  const statuses: Status[] = ['new', 'sent', 'ok', 'ng']

  return (
    <tr style={{ borderBottom: '1px solid #27272a' }}>
      <td style={{ padding: '10px 12px', fontSize: 14, color: '#e4e4e7' }}>
        <div style={{ fontWeight: 600 }}>{lead.name}</div>
        {lead.profileUrl && (
          <a href={lead.profileUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: '#f97316', textDecoration: 'none' }}>
            プロフィール
          </a>
        )}
      </td>
      <td style={{ padding: '10px 12px', fontSize: 13, color: '#a1a1aa' }}>
        {PLATFORM_LABELS[lead.platform as Platform] ?? lead.platform}
      </td>
      <td style={{ padding: '10px 12px', fontSize: 13, color: '#a1a1aa' }}>{lead.product}</td>
      <td style={{ padding: '10px 12px' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {statuses.map((s) => {
            const cfg = STATUS_CONFIG[s]
            const isActive = lead.status === s
            return (
              <button
                key={s}
                onClick={() => onStatusChange(lead.id, s)}
                title={cfg.label}
                style={{
                  padding: '4px 8px',
                  borderRadius: 6,
                  border: 'none',
                  fontSize: 15,
                  cursor: 'pointer',
                  background: isActive
                    ? s === 'new' ? '#3f3f46'
                      : s === 'sent' ? '#1d4ed8'
                      : s === 'ok' ? '#15803d'
                      : '#991b1b'
                    : '#27272a',
                  opacity: isActive ? 1 : 0.5,
                  transition: 'all 0.15s',
                }}
              >
                {cfg.emoji}
              </button>
            )
          })}
        </div>
      </td>
      <td style={{ padding: '10px 12px', fontSize: 12, color: '#71717a', maxWidth: 160 }}>
        <span style={{ overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          {lead.memo || '-'}
        </span>
      </td>
      <td style={{ padding: '10px 12px' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => onEdit(lead)} style={{ fontSize: 12, color: '#a1a1aa', background: 'none', border: 'none', cursor: 'pointer' }}>
            編集
          </button>
          <button onClick={() => onDelete(lead.id)} style={{ fontSize: 12, color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}>
            削除
          </button>
        </div>
      </td>
    </tr>
  )
}
