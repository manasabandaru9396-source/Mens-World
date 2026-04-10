'use client';

import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! Welcome to Men\'s World. How can we help you today?', isBot: true }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { id: Date.now(), text: inputText, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    setTimeout(() => {
      const botResponses = [
        'Thank you for your message! Our team will get back to you shortly.',
        'You can also reach us via WhatsApp for faster response.',
        'Feel free to browse our collection while you wait!',
        'Is there anything specific about our products you\'d like to know?'
      ];
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      setMessages(prev => [...prev, { id: Date.now() + 1, text: randomResponse, isBot: true }]);
    }, 1500);
  };

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919573293588?text=Hi!%20I'm%20interested%20in%20your%20products%20from%20Men's%20World"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.88 11.88 0 0 0 12 0C5.373 0 0 5.373 0 12c0 2.108.55 4.08 1.52 5.82L0 24l6.48-1.7A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12 0-3.19-1.24-6.18-3.48-8.52zM12 22.08c-1.84 0-3.6-.5-5.14-1.44l-.37-.22-3.84 1.01 1.03-3.75-.24-.38A9.92 9.92 0 0 1 2.04 12 9.96 9.96 0 0 1 12 2.04c5.5 0 9.96 4.46 9.96 9.96S17.5 22.08 12 22.08zm5.16-7.44c-.24-.12-1.44-.72-1.66-.8-.22-.08-.38-.12-.54.12-.16.24-.64.8-.78.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.36.1-.48.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.28s-.84.82-.84 2 .86 2.34.98 2.5c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.52.58.2 1.1.17 1.52.1.46-.08 1.44-.6 1.64-1.18.2-.58.2-1.08.14-1.18-.06-.12-.22-.18-.46-.3z" />
        </svg>
      </a>

      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-royal-gold hover:bg-royal-goldlight rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        title="Chat with us"
      >
        {isOpen ? <X className="w-6 h-6 text-royal-black" /> : <MessageCircle className="w-6 h-6 text-royal-black" />}
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-royal-black border border-royal-gold/30 rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-royal-gold to-royal-goldlight p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-royal-black rounded-full flex items-center justify-center">
              <span className="text-xl">👑</span>
            </div>
            <div>
              <h3 className="text-royal-black font-semibold text-sm">Men's World Support</h3>
              <p className="text-royal-black/70 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Online
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-royal-dark/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.isBot
                      ? 'bg-royal-black border border-white/10 text-white rounded-bl-none'
                      : 'bg-royal-gold text-royal-black rounded-br-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-3 bg-royal-black border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-royal-dark border border-white/10 rounded-full px-4 py-2 text-white text-sm focus:outline-none focus:border-royal-gold"
            />
            <button
              type="submit"
              className="w-10 h-10 bg-royal-gold hover:bg-royal-goldlight rounded-full flex items-center justify-center transition-colors"
            >
              <Send className="w-5 h-5 text-royal-black" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBox;
