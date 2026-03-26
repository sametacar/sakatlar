import type { WebhookRequest, WebhookResponse } from '../types/injury.types'

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL

export async function askInjuryQuestion(message: string): Promise<string> {
  const body: WebhookRequest = { message }

  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    throw new Error(`Webhook hatası: ${response.status}`)
  }

  const data: WebhookResponse = await response.json()
  return data.output
}
