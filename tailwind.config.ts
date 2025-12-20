
import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                pl: ['var(--font-inter)', 'sans-serif'], // Product Language (Body)
                code: ['var(--font-jetbrains)', 'monospace'], // Technical Language
            },
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                // Custom "System" Palette
                'neon-blue': '#00f3ff',     // Primary Accent
                'obsidian': '#0a0a0f',      // Deep Background
                'charcoal': '#12121a',      // Surface
                'steel': '#8892b0',         // Muted Text
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
        },
    },
    plugins: [],
};
export default config;
