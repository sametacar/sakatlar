export interface WebhookRequest {
  message: string
}

export interface WebhookResponse {
  output: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}
