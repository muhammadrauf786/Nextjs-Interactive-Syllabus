"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, CheckCircle2, Circle } from 'lucide-react';

export const SYLLABUS_WEEKS = [
    { id: 'week-1', title: 'HTML & CSS Basics' },
    { id: 'week-2', title: 'JavaScript Fundamentals' },
    { id: 'week-3', title: 'React Hooks Deep Dive' },
    { id: 'week-4', title: 'Next.js App Router' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [completed, setCompleted] = useState<string[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('syllabus_progress');
        if (saved) {
            try {
                setCompleted(JSON.parse(saved));
            } catch(e) {}
        }
    }, [pathname]); // Refresh when path changes to sync state

    return (
        <aside className="w-72 border-r border-slate-200 bg-white h-full flex flex-col shrink-0">
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-white" />
                </div>
                <h1 className="font-bold text-slate-800">Bootcamp Syllabus</h1>
            </div>

            <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
                <nav className="flex flex-col gap-1 px-4">
                    {SYLLABUS_WEEKS.map(week => {
                        const isActive = pathname === \`/week/\${week.id}\`;
                        const isDone = completed.includes(week.id);
                        
                        return (
                            <Link 
                                key={week.id}
                                href={\`/week/\${week.id}\`}
                                className={\`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors \${
                                    isActive 
                                        ? 'bg-indigo-50 text-indigo-700' 
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                }\`}
                            >
                                {isDone ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                ) : (
                                    <Circle className="w-5 h-5 text-slate-300" />
                                )}
                                {week.title}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            
            <div className="p-6 border-t border-slate-100">
                <div className="w-full bg-slate-100 rounded-full h-2 mb-2 overflow-hidden">
                    <div 
                        className="bg-emerald-500 h-full transition-all duration-500" 
                        style={{ width: \`\${(completed.length / SYLLABUS_WEEKS.length) * 100}%\` }}
                    ></div>
                </div>
                <p className="text-xs font-bold text-slate-500 text-center uppercase tracking-widest">
                    {Math.round((completed.length / SYLLABUS_WEEKS.length) * 100)}% Complete
                </p>
            </div>
        </aside>
    );
}
