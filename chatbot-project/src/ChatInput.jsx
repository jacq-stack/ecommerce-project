import { useState } from 'react'
import { Chatbot } from 'supersimpledev';

function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
        type: 'message'
      }
    ];

    setChatMessages(newChatMessages);
    setInputText('');

    setIsLoading(true);
    setChatMessages([
      ...newChatMessages,
      {
        message: 'loading-spinner.gif',
        sender: 'robot',
        id: crypto.randomUUID(),
        type: 'image'
      }
    ])

    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        type: 'message'
      }
    ]);
    setIsLoading(false);
  }

  function handleKeyDown(event) {
    if (isLoading || inputText === '') return;

    const key = event.key;

    if (key === 'Enter') {
      setInputText(event.target.value);
      sendMessage()
    } else if (key === 'Escape') {
      setInputText('');
    }

  }

  return (
    <div className="chat-input-container">
      <input
        className="chat-input"
        placeholder=""
        size="30"
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
      />

      <button
        className="send-button"
        onClick={sendMessage}
        disabled={isLoading || inputText === ''}
      >Send</button>
    </div>
  );
}

export default ChatInput
