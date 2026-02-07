import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: "#0B0F1A",
                    secondary: "#11162A",
                    card: "#161C34",
                },
                text: {
                    primary: "#E6E9F0",
                    secondary: "#9AA3B2",
                },
                accent: {
                    DEFAULT: "#8B5CF6",
                    soft: "#B9A8FF",
                },
                border: "#252C4A",
            },
            fontFamily: {
                sans: ["var(--font-inter)"],
            },
            fontSize: {
                "display": ["64px", { lineHeight: "1.1", fontWeight: "700" }],
                "h1": ["56px", { lineHeight: "1.2", fontWeight: "700" }],
                "h2": ["48px", { lineHeight: "1.2", fontWeight: "600" }],
                "h3": ["40px", { lineHeight: "1.3", fontWeight: "600" }],
                "body": ["18px", { lineHeight: "1.7", fontWeight: "400" }],
            },
            animation: {
                "fade-up": "fadeUp 0.8s ease-out",
                "fade-in": "fadeIn 0.6s ease-out",
                "scale-in": "scaleIn 0.3s ease-out",
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(40px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                scaleIn: {
                    "0%": { transform: "scale(0.95)" },
                    "100%": { transform: "scale(1)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
