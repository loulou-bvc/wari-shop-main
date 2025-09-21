import React from 'react';

interface ChatBubbleProps {
    role: 'user' | 'bot';
    content: string;
}

export default function ChatBubble({ role, content }: ChatBubbleProps) {
    const isUser = role === 'user';

    return (
        <div className={`w-full flex ${isUser ? 'justify-end' : 'justify-start'} mb-2`}>
            <div
                className={`max-w-[75%] px-4 py-2 rounded-lg text-sm whitespace-pre-line leading-relaxed
        ${isUser ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}
            >
                {content}
            </div>
        </div>
    );
}