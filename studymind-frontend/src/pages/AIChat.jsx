import { useState } from "react";

function AIChat() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {

    setMessages([
      ...messages,
      {
        sender: "user",
        text: message
      }
    ]);

    setMessage("");
  };

  return (
    <div>

      <h2>AI Chat</h2>

      <div>

        {messages.map((msg, index) => (
          <p key={index}>
            <strong>{msg.sender}:</strong>
            {msg.text}
          </p>
        ))}

      </div>

      <input
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>
  );
}

export default AIChat;