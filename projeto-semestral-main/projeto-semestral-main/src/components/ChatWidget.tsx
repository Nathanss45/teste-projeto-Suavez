import React, { useState } from 'react';
import './ChatWidget.css'; // Import the CSS for styling

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]); // Removido o texto inicial
  const [input, setInput] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const response = await fetch('http://localhost:3001/chat/process-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      const botMessage = {
        sender: 'bot',
        text: formatBotMessage(data.treatment, data.hospitals),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        sender: 'bot',
        text: 'Desculpe, algo deu errado. Tente novamente mais tarde.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const formatBotMessage = (treatment: string, hospitals: string) => {
    const formattedTreatment = treatment ? treatment.replace(/\n/g, '<br />') : '<p>Nenhuma informação sobre tratamento.</p>';
    const formattedHospitals = hospitals ? hospitals.replace(/\n/g, '<br />') : '<p>Nenhuma informação sobre hospitais.</p>';

    return (
      <div>
        {treatment && (
          <div>
            <p><strong>Tratamento:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: formattedTreatment }} />
          </div>
        )}
        {hospitals && (
          <div>
            <p><strong>Hospitais:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: formattedHospitals }} />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="chat-widget">
      <div className={`chat-icon ${isOpen ? 'open' : ''}`} onClick={toggleChat}>
        💬
      </div>
      {isOpen && (
        <div className="chat-box">
          <div className="chat-header">
            <span>Chat com IA</span>
            <button onClick={toggleChat}>×</button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender === 'user' ? 'user' : 'bot'}`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua mensagem..."
            />
            <button onClick={sendMessage}>Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;