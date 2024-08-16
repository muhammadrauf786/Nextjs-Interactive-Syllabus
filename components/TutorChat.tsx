"use client";
import React, { useRef, useEffect } from 'react';
import { useChat } from 'ai/react';
import { Bot, User, Send, Loader2, Sparkles } from 'lucide-react';

interface TutorChatProps {
    context: string;
}

export default function TutorChat({ context }: TutorChatProps) {
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        api: '/api/tutor',
        body: { context } // Pass current week's context to the LLM
    });

    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex flex-col h-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-4 bg-indigo-600 text-white flex items-center gap-3 shrink-0">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-bold">AI Tutor</h3>
                    <p className="text-xs text-indigo-200 font-medium">Context: Current Lesson</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4 custom-scrollbar">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-6">
                        <Sparkles className="w-10 h-10 mb-3 opacity-20" />
                        <p className="text-sm">Hi! I'm your Socratic Tutor. Ask me anything about this week's lesson. I won't give you the answers directly, but I'll guide you there.</p>
                    </div>
                )}
                
                {messages.map((m) => (
                    <div key={m.id} className={\`flex gap-3 \${m.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
                        {m.role !== 'user' && (
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-indigo-600" />
                            </div>
                        )}
                        <div className={\`p-3 max-w-[85%] text-sm leading-relaxed rounded-2xl \${
                            m.role === 'user' 
                                ? 'bg-indigo-600 text-white rounded-tr-sm' 
                                : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                        }\`}>
                            {m.content}
                        </div>
                    </div>
                ))}
                
                {isLoading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="p-3 bg-white border border-slate-200 rounded-2xl rounded-tl-sm shadow-sm">
                            <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-200 shrink-0 flex gap-2">
                <input 
                    type="text"
                    value={input}
                    onChange={handleInputChange}
                    placeholder="I don't understand React Hooks..."
                    className="flex-1 px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
                <button 
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                    <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
}
