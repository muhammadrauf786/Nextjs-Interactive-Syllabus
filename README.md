# Next.js Interactive Syllabus

A modern EdTech platform for Bootcamps and Online Courses. Students navigate through weekly syllabus content using Next.js App Router dynamic routing. If they get stuck, they can ask the embedded AI Tutor. The AI is specifically context-aware of the current week's lesson and is trained to act as a Socratic guide—refusing to give direct homework answers, but instead guiding the student to understanding.

## Features
- **Dynamic Routing:** `[weekId]` routing efficiently loads markdown content for any given week in the curriculum.
- **Context-Aware AI Tutor:** The Vercel AI SDK powers a chat interface that knows exactly what the student is currently reading.
- **Socratic Safeguards:** The LLM prompt explicitly prevents the AI from writing complete blocks of code or solving assignments for the user.
- **Progress Tracking:** Saves completed weeks locally.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
