import { useState } from 'react'
import './App.css'
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';

function App() {
  const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className="app-container">
      <ChatMessages
        chatMessages={chatMessages}
      />

      {chatMessages.length === 0 && <p>Welcome to the chatbot project! Send a message using the textbook below</p>}

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
