"use client";
import React from 'react';

interface MarkdownRendererProps {
    content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
    // A highly simplified markdown renderer for the sake of avoiding massive dependencies
    // In production, use react-markdown
    const renderSimpleMd = (text: string) => {
        const lines = text.split('\\n');
        return lines.map((line, i) => {
            if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-slate-900 mt-8 mb-4">{line.replace('## ', '')}</h2>;
            if (line.startsWith('# ')) return <h1 key={i} className="text-4xl font-extrabold text-slate-900 mb-6">{line.replace('# ', '')}</h1>;
            if (line.startsWith('- ')) return <li key={i} className="ml-6 list-disc mb-2 text-slate-700">{line.replace('- ', '')}</li>;
            if (line.trim() === '') return <div key={i} className="h-4"></div>;
            return <p key={i} className="text-slate-700 mb-4 leading-relaxed">{line}</p>;
        });
    };

    return (
        <div className="prose prose-slate max-w-none">
            {renderSimpleMd(content)}
        </div>
    );
}
