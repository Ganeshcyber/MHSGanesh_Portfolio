"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline";
    href?: string;
    onClick?: () => void;
    className?: string;
}

export default function Button({
    children,
    variant = "primary",
    href,
    onClick,
    className = ""
}: ButtonProps) {
    const baseStyles = "px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300";

    const variants = {
        primary: "bg-accent text-white hover:bg-accent-soft hover:shadow-lg hover:shadow-accent/50",
        secondary: "bg-bg-secondary text-text-primary hover:bg-bg-card border border-border",
        outline: "border-2 border-accent text-accent hover:bg-accent hover:text-white"
    };

    const Component = href ? motion.a : motion.button;

    return (
        <Component
            href={href}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            target={href ? "_blank" : undefined}
            rel={href ? "noopener noreferrer" : undefined}
        >
            {children}
        </Component>
    );
}
