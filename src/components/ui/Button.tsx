
import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'outline' | 'ghost';
    className?: string;
}

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-md font-code text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-blue/50 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-neon-blue/10 text-neon-blue border border-neon-blue/20 hover:bg-neon-blue/20 hover:border-neon-blue/40",
        outline: "bg-transparent text-steel border border-steel/20 hover:text-neon-blue hover:border-neon-blue/30",
        ghost: "bg-transparent text-steel hover:text-white hover:bg-white/5",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
}
