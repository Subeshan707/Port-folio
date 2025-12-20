
import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function Button({ children, variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center rounded-md font-code font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-blue/50 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-neon-blue/10 text-neon-blue border border-neon-blue/20 hover:bg-neon-blue/20 hover:border-neon-blue/40 shadow-[0_0_10px_rgba(0,243,255,0.1)] hover:shadow-[0_0_20px_rgba(0,243,255,0.2)]",
        outline: "bg-transparent text-steel border border-steel/20 hover:text-neon-blue hover:border-neon-blue/30 backdrop-blur-sm",
        ghost: "bg-transparent text-steel hover:text-white hover:bg-white/5",
    };

    const sizes = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
}
