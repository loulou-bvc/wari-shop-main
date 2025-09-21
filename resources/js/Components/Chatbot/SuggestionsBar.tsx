// components/SuggestionsBar.tsx
import React from 'react';

interface SuggestionsBarProps {
    suggestions: string[];
    onSelect: (text: string) => void;
}

export default function SuggestionsBar({ suggestions, onSelect }: SuggestionsBarProps) {
    return (
        <div className="flex gap-2 flex-wrap mb-4 px-2">
            {suggestions.map((s, i) => (
                <button
                    key={i}
                    onClick={() => onSelect(s)}
                    className="px-3 py-1 bg-gray-100 border border-gray-300 text-sm rounded-full hover:bg-gray-200 transition shadow-sm"
                >
                    {s}
                </button>
            ))}
        </div>
    );
}
