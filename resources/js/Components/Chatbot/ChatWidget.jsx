'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Bot, SendHorizonal, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import axios from 'axios';

export default function ChatWidget({ user }) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    const containerRef = useRef(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggle = () => setOpen((prev) => !prev);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const { data } = await axios.post('/api/chat/respond', {
                prompt: input,
                history: newMessages,
                memory: {
                    nom: user?.name || '',
                    email: user?.email || '',
                },
            });

            setMessages((prev) => [...prev, { role: 'assistant', content: data.response }]);
        } catch {
            setMessages((prev) => [...prev, { role: 'assistant', content: "❌ Erreur de traitement." }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    if (!mounted) return null;

    return createPortal(
        <div className="fixed bottom-4 right-4 z-50">
            {open ? (
                <div className="w-80 h-[420px] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden border border-gray-200">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-3 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Bot size={20} />
                            <span className="font-semibold">Assistant</span>
                        </div>
                        <button onClick={toggle}>
                            <X className="w-5 h-5 hover:text-gray-200" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50 text-sm">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={clsx(
                                    'p-2 rounded-lg whitespace-pre-wrap',
                                    msg.role === 'user'
                                        ? 'bg-blue-100 self-end ml-auto max-w-[80%]'
                                        : 'bg-gray-200 self-start mr-auto max-w-[85%]'
                                )}
                            >
                                {msg.content}
                            </div>
                        ))}
                        {loading && (
                            <div className="text-gray-500 text-xs italic">L’assistant réfléchit...</div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="border-t p-2 bg-white flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Écrivez votre message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            className="flex-1 px-3 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <button
                            onClick={sendMessage}
                            className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition"
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <SendHorizonal size={16} />}
                        </button>
                    </div>
                </div>
            ) : (
                <button
                    onClick={toggle}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg p-4 flex items-center justify-center"
                    aria-label="Ouvrir le chatbot"
                >
                    <Bot className="w-5 h-5" />
                </button>
            )}
        </div>,
        document.body
    );
}
