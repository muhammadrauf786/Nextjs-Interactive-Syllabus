# Product Requirements Document (PRD)

**Project Title:** Next.js Interactive Syllabus
**Category:** React/Next.js - Web Applications
**Target Audience:** Bootcamps, Online Course Creators.

## 1. Executive Summary & Objective
A step up from Day 199. The "Next.js Interactive Syllabus" is a student-facing dashboard. A student logs in and sees their 12-week course. The AI acts as a "Tutor Chatbot" embedded in the syllabus. If the student doesn't understand "Week 3: React Hooks", they can ask the AI, which is specifically context-aware of the syllabus and provides analogies tailored to the student's background.

## 2. Core Features & Capabilities
- **Static Content Routing:** Uses Next.js App Router `[weekId]` to dynamically render the syllabus content for the selected week.
- **Context-Aware Tutor:** The Vercel AI SDK is used to power the chat. The system prompt dynamically injects the *current week's* markdown content so the AI knows exactly what the student is struggling with.
- **Progress Tracking:** Saves the student's completion status to `localStorage` or a lightweight DB.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** EdTech / Contextual AI.
- **Dependencies:** `ai`, `openai`, `lucide-react`.

### 3.1 Required Directory Structure
```text
Nextjs_Interactive_Syllabus/
├── Nextjs_Interactive_Syllabus_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── week/[weekId]/page.tsx
│   ├── api/tutor/route.ts
├── components/
│   ├── Sidebar.tsx
│   ├── MarkdownRenderer.tsx
│   └── TutorChat.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "EdTech Platform" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Next.js Interactive Syllabus`.
  - **Commit 2:** Message: `Add dynamic routing for syllabus weeks and progress tracking`.
  - **Commit 3:** Message: `Integrate Vercel AI SDK for context-aware tutor chatbot`.

## 5. Security & Edge Cases
- **Scope Creep (AI):** Students might ask the tutor to write their homework code for them. The system prompt MUST instruct the AI to act as a Socratic tutor—guiding the student to the answer and refusing to write complete blocks of code for assignments.
