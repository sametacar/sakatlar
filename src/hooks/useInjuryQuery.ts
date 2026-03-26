import { useState } from 'react'
import { askInjuryQuestion } from '../services/webhook.service'
import type { ChatMessage } from '../types/injury.types'

export function useInjuryQuery() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function sendMessage(message: string) {
    setLoading(true)
    setError(null)

    setMessages(prev => [...prev, { role: 'user', content: message }])

    try {
      const response = await askInjuryQuestion(message)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
    } catch (err) {
      setError('Bir hata oluştu. Lütfen tekrar deneyin.')
    } finally {
      setLoading(false)
    }
  }

  return { messages, loading, error, sendMessage }
}
