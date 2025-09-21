'use client';

import { useState, useRef, useEffect, type KeyboardEvent, JSX } from 'react';
import { SendHorizonal, Loader2 } from 'lucide-react';
import React from 'react';

type Message = {
    role: 'user' | 'bot';
    content: string;
};

const suggestions: string[] = [
    'Où en est ma commande ?',
    'Avez-vous des produits en promotion ?',
    'Je cherche un canapé en tissu',
    'Quels sont les délais de livraison ?',
];

export default function ChatBot(): JSX.Element {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async (): Promise<void> => {
        if (!input.trim()) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input }),
            });

            const data = await res.json();

            const botMessage: Message = {
                role: 'bot',
                content: data.reply || 'Erreur lors de la réponse.',
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Erreur lors de la requête:', error);
            setMessages(prev => [
                ...prev,
                { role: 'bot', content: '❌ Une erreur est survenue.' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="max-w-xl mx-auto px-4 py-6 border border-gray-200 rounded-2xl shadow-sm bg-white min-h-[80vh] flex flex-col">
            <h2 className="text-xl font-bold mb-2 text-center">🤖 Assistant Boutique</h2>

            <div className="flex gap-2 flex-wrap mb-4">
                {suggestions.map((s: string, i: number) => (
                    <button
                        key={i}
                        onClick={() => setInput(s)}
                        className="px-3 py-1 bg-gray-100 text-sm rounded-full hover:bg-gray-200 transition"
                    >
                        {s}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 mb-4 flex flex-col">
                {messages.map((msg: Message, i: number) => (
                    <div
                        key={i}
                        className={`max-w-[75%] p-3 rounded-lg text-sm whitespace-pre-line ${
                            msg.role === 'user'
                                ? 'bg-blue-600 text-white self-end rounded-br-none'
                                : 'bg-gray-100 text-gray-800 self-start rounded-bl-none'
                        }`}
                    >
                        {msg.content}
                    </div>
                ))}

                {loading && (
                    <div className="flex items-center gap-2 text-gray-500 text-sm self-start">
                        <Loader2 className="animate-spin w-4 h-4" />
                        <span>Le bot rédige une réponse...</span>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            <div className="flex items-center gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Posez votre question..."
                    className="flex-1 border px-4 py-2 rounded-full shadow-inner focus:outline-none"
                />
                <button
                    onClick={sendMessage}
                    disabled={loading}
                    className="bg-blue-600 text-white rounded-lg px-3 py-2 hover:bg-blue-700 transition"
                >
                    {loading
                        ? <Loader2 className="animate-spin w-4 h-4" />
                        : <SendHorizonal size={16} />}
                </button>
            </div>
        </div>
    );
}
