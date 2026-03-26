import { useState } from 'react'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!value.trim()) return
    onSend(value.trim())
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="chat-input-form">
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Soru sor... (örn: Galatasaray'da kimler sakat?)"
        disabled={disabled}
        className="chat-input"
      />
      <button type="submit" disabled={disabled || !value.trim()} className="chat-button">
        {disabled ? '...' : 'Sor'}
      </button>
    </form>
  )
}
