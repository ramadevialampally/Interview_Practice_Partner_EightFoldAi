import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { messages, role } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { feedback: "API Key missing. Cannot generate feedback. Please restart the server if you just added it." },
                { status: 200 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const prompt = `Analyze the following interview transcript for a ${role} position and provide detailed feedback.

    Transcript:
    ${messages.map((m: any) => `${m.role}: ${m.content}`).join("\n")}
    
    Please provide feedback in the following format:
1. ** Strengths **: What did the candidate do well ?
    2. ** Areas for Improvement **: What specific things can be improved ?
        3. ** Communication Style **: How was their clarity, tone, and pacing ?
            4. ** Technical / Role Fit **: Did they demonstrate the necessary knowledge ?
                5. ** Overall Score **: A score out of 10.
    
    Keep the feedback constructive and actionable.`;

        const result = await model.generateContent(prompt);
        const feedback = result.response.text();

        return NextResponse.json({ feedback });
    } catch (error) {
        console.error("Error generating feedback:", error);
        return NextResponse.json(
            { error: "Failed to generate feedback" },
            { status: 500 }
        );
    }
}
