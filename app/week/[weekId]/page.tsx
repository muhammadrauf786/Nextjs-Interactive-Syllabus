"use client";
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import TutorChat from '@/components/TutorChat';
import { CheckCircle2, Circle } from 'lucide-react';

const WEEK_CONTENT: Record<string, string> = {
    'week-1': \`# HTML & CSS Basics\\n\\nWelcome to Week 1! We will learn the building blocks of the web.\\n\\n## HTML Structure\\n- Tags and Elements\\n- Semantic HTML\\n\\n## CSS Styling\\n- Selectors and Specificity\\n- Flexbox\\n- Grid\`,
    'week-2': \`# JavaScript Fundamentals\\n\\nWelcome to Week 2! We will learn how to make the web interactive.\\n\\n## Variables & Functions\\n- Let vs Const\\n- Arrow functions\\n\\n## Control Flow\\n- If statements\\n- Loops (for, while)\`,
    'week-3': \`# React Hooks Deep Dive\\n\\nWelcome to Week 3! React Hooks allow us to use state and lifecycle methods in functional components.\\n\\n## useState\\n- How to declare state\\n- Updating state correctly\\n\\n## useEffect\\n- Side effects in React\\n- Dependency array explained\`,
    'week-4': \`# Next.js App Router\\n\\nWelcome to Week 4! Next.js 14 introduces the new App Router.\\n\\n## Server vs Client Components\\n- When to use "use client"\\n- Benefits of Server Components\\n\\n## Routing\\n- File-system based routing\\n- Dynamic segments\`,
};

export default function WeekPage({ params }: { params: { weekId: string } }) {
    const content = WEEK_CONTENT[params.weekId];
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('syllabus_progress');
        if (saved) {
            try {
                const arr = JSON.parse(saved);
                setIsCompleted(arr.includes(params.weekId));
            } catch(e) {}
        } else {
            setIsCompleted(false);
        }
    }, [params.weekId]);

    const toggleComplete = () => {
        const saved = localStorage.getItem('syllabus_progress');
        let arr = saved ? JSON.parse(saved) : [];
        
        if (arr.includes(params.weekId)) {
            arr = arr.filter((id: string) => id !== params.weekId);
        } else {
            arr.push(params.weekId);
        }
        
        localStorage.setItem('syllabus_progress', JSON.stringify(arr));
        setIsCompleted(!isCompleted);
        
        // Dispatch event to force sidebar to re-render in same window
        window.dispatchEvent(new Event('storage'));
    };

    if (!content) {
        return <div className="p-8">Week not found.</div>;
    }

    return (
        <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden text-slate-800">
            <Sidebar />
            
            <main className="flex-1 flex overflow-hidden">
                
                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8 lg:p-12 custom-scrollbar">
                    <div className="max-w-3xl mx-auto bg-white rounded-3xl p-10 shadow-sm border border-slate-200">
                        
                        <div className="flex justify-end mb-8">
                            <button 
                                onClick={toggleComplete}
                                className={\`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-colors \${
                                    isCompleted 
                                        ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' 
                                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }\`}
                            >
                                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                {isCompleted ? 'Marked as Done' : 'Mark as Done'}
                            </button>
                        </div>
                        
                        <MarkdownRenderer content={content} />
                    </div>
                </div>

                {/* AI Tutor Panel */}
                <aside className="w-[400px] p-6 shrink-0 h-full border-l border-slate-200 bg-white shadow-xl z-10">
                    <TutorChat context={content} />
                </aside>

            </main>
        </div>
    );
}
