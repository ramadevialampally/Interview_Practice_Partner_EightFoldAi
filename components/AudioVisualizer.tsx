"use client";

import { cn } from "@/lib/utils";

interface AudioVisualizerProps {
    isSpeaking: boolean;
    className?: string;
}

export function AudioVisualizer({ isSpeaking, className }: AudioVisualizerProps) {
    return (
        <div className={cn("flex items-center justify-center gap-1 h-12", className)}>
            {[...Array(5)].map((_, i) => (
                <div
                    key={i}
                    className={cn(
                        "w-2 bg-blue-500 rounded-full transition-all duration-100",
                        isSpeaking ? "animate-pulse" : "h-2"
                    )}
                    style={{
                        height: isSpeaking ? `${Math.random() * 100}%` : "8px",
                        animationDelay: `${i * 0.1}s`,
                    }}
                />
            ))}
        </div>
    );
}
