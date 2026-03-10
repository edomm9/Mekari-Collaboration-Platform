'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Send, Code, Image as ImageIcon, Video, CheckCircle, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThreadPage({ params }: { params: { threadId: string } }) {
  const t = useTranslations('chat');
  const f = useTranslations('features');
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mock initial messages
    setMessages([
      {
        id: '1',
        senderId: 'bot',
        content: "Hello! I'm MEKARI AI. I've analyzed your query about React performance. Have you tried using `useMemo` for heavy computations?",
        type: 'text',
        isAI: true,
        createdAt: new Date(Date.now() - 100000),
      },
      {
        id: '2',
        senderId: 'user123',
        content: "Yes, but the re-renders are still happening on the parent component.",
        type: 'text',
        createdAt: new Date(Date.now() - 50000),
      }
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Math.random().toString(),
      senderId: 'user123',
      content: input,
      type: 'text',
      createdAt: new Date(),
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-white dark:bg-zinc-950">
      {/* Thread Header */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 px-8 py-4 flex items-center justify-between bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-lg font-bold tracking-tight">React Performance Issues</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded font-bold uppercase tracking-wider">React</span>
            <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Frontend</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors">
            <Video className="w-4 h-4" />
            {f('startLive')}
          </button>
          <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
            <CheckCircle className="w-4 h-4" />
            {f('markSolved')}
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.senderId === 'user123' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                msg.isAI ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'bg-zinc-100 dark:bg-zinc-800'
              }`}>
                {msg.isAI ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
              </div>
              <div className={`max-w-[70%] space-y-1 ${msg.senderId === 'user123' ? 'items-end' : ''}`}>
                <div className={`px-6 py-4 rounded-3xl text-sm leading-relaxed ${
                  msg.senderId === 'user123' 
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 rounded-tr-none' 
                    : 'bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 px-2">
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-8 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder={t('placeholder')}
            rows={1}
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl pl-6 pr-32 py-4 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all resize-none"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              <Code className="w-5 h-5" />
            </button>
            <button className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              <ImageIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSend}
              className="bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 p-2.5 rounded-xl hover:opacity-90 transition-opacity ml-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
