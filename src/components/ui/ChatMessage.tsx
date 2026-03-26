import type { ChatMessage as ChatMessageType } from '../../types/injury.types'

interface ChatMessageProps {
  message: ChatMessageType
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`chat-message ${isUser ? 'chat-message--user' : 'chat-message--assistant'}`}>
      <span className="chat-message__label">{isUser ? 'Sen' : 'Asistan'}</span>
      <p className="chat-message__content">{message.content}</p>
    </div>
  )
}
