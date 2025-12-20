
import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function Card({ children, className, hoverEffect = false, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "bg-charcoal/50 border border-white/5 rounded-lg p-6 backdrop-blur-sm",
                hoverEffect && "transition-all duration-300 hover:border-neon-blue/30 hover:bg-charcoal hover:-translate-y-1",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
