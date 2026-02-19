import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatGuide: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'السلام عليكم ورحمة الله! أنا رفيقك في رمضان. اسألني عن أي شيء يخص الصيام، أوقات الصلاة، الأدعية، أو التاريخ الإسلامي.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Format history for Gemini API
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const responseText = await geminiService.getChatResponse(history, userMessage.text);

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "عذراً، لم أستطع توليد إجابة.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-140px)] flex-col rounded-2xl bg-white/5 shadow-xl ring-1 ring-white/10 md:h-[600px]">
      {/* Header */}
      <div className="flex items-center space-x-3 space-x-reverse border-b border-white/10 bg-white/5 p-4 rounded-t-2xl">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ramadan-emerald/20">
          <Sparkles className="h-5 w-5 text-ramadan-emerald" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">دليل رمضان</h2>
          <p className="text-xs text-gray-400">اسأل عن الأمور الروحانية</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] items-start space-x-2 space-x-reverse md:max-w-[75%]`}>
              {msg.role === 'model' && (
                <div className="mt-1 hidden h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-ramadan-gold/20 md:flex">
                  <Bot className="h-4 w-4 text-ramadan-gold" />
                </div>
              )}
              <div
                className={`rounded-2xl p-4 shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-ramadan-emerald text-white rounded-tr-none'
                    : 'bg-slate-700 text-gray-100 rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
              </div>
              {msg.role === 'user' && (
                <div className="mt-1 hidden h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-ramadan-emerald/20 md:flex">
                  <User className="h-4 w-4 text-ramadan-emerald" />
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-2 space-x-reverse rounded-2xl rounded-tl-none bg-slate-700 p-4">
              <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '0ms' }}></div>
              <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '150ms' }}></div>
              <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-white/10 p-4">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اكتب سؤالك هنا..."
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 pl-12 text-sm text-white placeholder-gray-500 focus:border-ramadan-emerald focus:outline-none focus:ring-1 focus:ring-ramadan-emerald"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute left-2 rounded-lg bg-ramadan-emerald p-2 text-white transition-colors hover:bg-emerald-600 disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4 transform rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatGuide;