import ChatMessage from "./ChatMessage";
import useAutoScroll from "./useAutoScroll";

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useAutoScroll(chatMessages);

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
            type={chatMessage.type}
          />
        )
      })}
    </div>
  );
}

export default ChatMessages
