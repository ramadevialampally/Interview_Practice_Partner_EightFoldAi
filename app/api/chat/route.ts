import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { messages, role } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { response: "I'm sorry, but I haven't been configured with an API key yet. Please add GEMINI_API_KEY to your .env.local file and restart the server." },
                { status: 200 } // Return 200 to show message in chat
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const systemPrompt = `You are an expert interviewer conducting a job interview for a ${role} position. 
    Your goal is to assess the candidate's qualifications, soft skills, and technical abilities.

Guidelines:
- Ask one question at a time.
    - Be professional but encouraging.
    - If the candidate's answer is too brief, ask a follow-up question.
    - If the candidate asks for clarification, provide it.
    - Do not provide feedback yet; just conduct the interview.
    - Keep your responses concise(under 3 sentences) to maintain a natural conversation flow.
    
    Current conversation history:
    ${messages.map((m: any) => `${m.role}: ${m.content}`).join("\n")}

Interviewer: `;

        const result = await model.generateContent(systemPrompt);
        const response = result.response.text();

        return NextResponse.json({ response });
    } catch (error) {
        console.error("Error generating content:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Failed to generate response" },
            { status: 500 }
        );
    }
}
