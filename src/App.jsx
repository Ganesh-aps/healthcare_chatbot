import React, { useState, useRef, useEffect } from 'react';
import Layout from './components/Layout';
import ChatBubble from './components/ChatBubble';
import ChatInput from './components/ChatInput';

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm Dr. AI. How can I help you with your health today?", isUser: false }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = { id: Date.now(), text, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI delay and response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: "I understand. Could you tell me more about how long you've been experiencing this?",
        isUser: false
      };
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50/50">
        <div className="max-w-3xl mx-auto">
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
          ))}

          {isLoading && (
            <div className="flex justify-start mb-4">
              <div className="flex flex-row gap-3">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold bg-emerald-100 text-emerald-600">
                  AI
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-2xl rounded-tl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </Layout>
  );
}

export default App;
