'use client'
import { useState } from 'react'

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      style={{
        padding: '4px 12px',
        background: copied ? '#16a34a' : '#f97316',
        color: '#fff',
        border: 'none',
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'background 0.2s',
        whiteSpace: 'nowrap',
      }}
    >
      {copied ? 'コピー済' : 'コピー'}
    </button>
  )
}
