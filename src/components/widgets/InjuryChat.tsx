import { useInjuryQuery } from '../../hooks/useInjuryQuery'
import { ChatInput } from '../ui/ChatInput'
import { ChatMessage } from '../ui/ChatMessage'

export function InjuryChat() {
  const { messages, loading, error, sendMessage } = useInjuryQuery()

  return (
    <div className="injury-chat">
      <div className="injury-chat__header">
        <h1>Süper Lig Sakatlık Takip</h1>
        <p>GS - FB - BJK</p>
        <p>oyuncularının sakatlıkları hakkında bilgi edin</p>
      </div>

      <div className="injury-chat__messages">
        {messages.length === 0 && (
          <p className="injury-chat__empty">
            Sormak istediğin bir şey var mı?<br />
            Örn: "Beşiktaş'ta kimler sakat?" veya "En uzun süredir sakat olan kim?"
          </p>
        )}
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}
        {loading && (
          <div className="chat-message chat-message--assistant">
            <span className="chat-message__label">Asistan</span>
            <p className="chat-message__content">Düşünüyor...</p>
          </div>
        )}
        {error && <p className="injury-chat__error">{error}</p>}
      </div>

      <ChatInput onSend={sendMessage} disabled={loading} />
    </div>
  )
}
