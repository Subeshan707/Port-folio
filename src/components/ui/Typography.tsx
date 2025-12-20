
import { cn } from "@/lib/utils";
import React from "react";

// Utility function would be in /lib/utils.ts, but standard definition here for now if missing
// Assuming standard shadcn/tailwind setup usually includes a utils file or we create it.
// I will create utils.ts in a separate step if needed, but for now I'll inline the class merger if simple 
// or assume user setups often have it. Actually wait, I need to create /lib/utils.ts first if I use it.
// I will create it in this same turn or avoid import. 
// Let's create the components without external dep first or include simple join.


interface TextProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export function H1({ children, className, ...props }: TextProps) {
    return (
        <h1
            className={cn("font-pl text-4xl md:text-6xl font-bold tracking-tight text-white", className)}
            {...props}
        >
            {children}
        </h1>
    );
}

export function H2({ children, className, ...props }: TextProps) {
    return (
        <h2
            className={cn("font-pl text-2xl md:text-3xl font-semibold tracking-tight text-white/90", className)}
            {...props}
        >
            {children}
        </h2>
    );
}

export function SectionHeading({ children, number, className, ...props }: TextProps & { number: string }) {
    return (
        <div className={cn("flex items-center gap-4 mb-8", className)}>
            <span className="font-code text-neon-blue text-sm md:text-base">0{number}.</span>
            <h2 className={cn("font-pl text-2xl md:text-3xl font-bold text-white", className)} {...props}>
                {children}
            </h2>
            <div className="h-[1px] bg-charcoal flex-grow ml-4" />
        </div>
    )
}

export function Paragraph({ children, className, ...props }: TextProps) {
    return (
        <p
            className={cn("font-pl text-steel text-base md:text-lg leading-relaxed", className)}
            {...props}
        >
            {children}
        </p>
    );
}

export function CodeText({ children, className, ...props }: TextProps) {
    return (
        <span
            className={cn("font-code text-neon-blue/90 text-sm", className)}
            {...props}
        >
            {children}
        </span>
    );
}
