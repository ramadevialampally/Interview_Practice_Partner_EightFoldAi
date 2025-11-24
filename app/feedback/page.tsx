"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

import { Suspense } from "react";

function FeedbackContent() {
    const searchParams = useSearchParams();
    const role = searchParams.get("role") || "general";
    const [feedback, setFeedback] = useState<string>("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, we would pass the session ID or messages. 
        // For this demo, we'll simulate fetching feedback or use local storage if we had it.
        // Since we didn't persist messages in a DB, we can't easily fetch them here without passing them.
        // To fix this, I should have passed messages via state or context.
        // For simplicity, I'll mock the feedback call or show a placeholder if no data.

        // ACTUALLY, to make this work properly without a DB, I should probably generate feedback 
        // IN the interview page and then pass the result here, OR store messages in localStorage.
        // Let's use localStorage for this demo.

        const storedMessages = localStorage.getItem("interview_messages");
        if (storedMessages) {
            const messages = JSON.parse(storedMessages);
            fetchFeedback(messages);
        } else {
            setFeedback("No interview data found. Please start a new interview.");
            setLoading(false);
        }
    }, []);

    const fetchFeedback = async (messages: any[]) => {
        try {
            const response = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages, role }),
            });
            const data = await response.json();
            setFeedback(data.feedback);
        } catch (error) {
            setFeedback("Failed to generate feedback. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <div className="max-w-3xl mx-auto space-y-6">
                <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Link>

                <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-4 border-b pb-6">
                        <div className="p-3 bg-green-100 text-green-600 rounded-full">
                            <CheckCircle className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Interview Complete</h1>
                            <p className="text-gray-500">Here is your performance report for the {role} position.</p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                            <p className="text-gray-500">Analyzing your responses...</p>
                        </div>
                    ) : (
                        <div className="prose prose-blue max-w-none text-black prose-headings:text-black prose-p:text-black prose-strong:text-black prose-li:text-black prose-ul:text-black prose-ol:text-black">
                            <ReactMarkdown>{feedback}</ReactMarkdown>
                        </div>
                    )}

                    <div className="pt-6 border-t flex justify-end">
                        <Link
                            href="/"
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Start New Interview
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function FeedbackPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>}>
            <FeedbackContent />
        </Suspense>
    );
}
