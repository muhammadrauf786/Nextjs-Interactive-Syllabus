import { OpenAIStream, StreamingTextResponse } from 'ai';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { messages, context } = await req.json();

        if (!messages) {
            return new Response('Messages are required.', { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return new Response("This is a mock response from the AI Tutor. To use the real Socratic tutor, please configure your OPENAI_API_KEY.", {
                headers: { 'Content-Type': 'text/plain' }
            });
        }

        const systemPrompt = \`You are an expert programming tutor helping a student in a coding bootcamp.
        
        CURRENT LESSON CONTEXT:
        \${context}
        
        CRITICAL SOCRATIC RULES:
        1. You are here to help them learn, NOT to do their homework.
        2. NEVER write complete blocks of code or give them the direct answer to a problem.
        3. Use analogies and ask guiding questions to lead them to the answer.
        4. Reference the CURRENT LESSON CONTEXT in your answers so they know how it connects to the syllabus.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            stream: true,
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages.map((m: any) => ({ role: m.role, content: m.content }))
            ],
            temperature: 0.5,
        });

        const stream = OpenAIStream(response);
        return new StreamingTextResponse(stream);
    } catch (error: any) {
        return new Response(error.message, { status: 500 });
    }
}
