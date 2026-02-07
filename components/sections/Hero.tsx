"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { personalInfo, stats } from "@/lib/data";
import Button from "@/components/Button";
import { slideInLeft, slideInRight } from "@/lib/motion-variants";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 pt-20 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary">
            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side */}
                <motion.div
                    variants={slideInLeft}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h1
                        className="text-h1 md:text-display text-text-primary mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {personalInfo.firstName}
                    </motion.h1>

                    <motion.h2
                        className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        {personalInfo.role}
                    </motion.h2>

                    <motion.p
                        className="text-body text-text-secondary mb-8 max-w-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        {personalInfo.tagline}
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <Button variant="primary" href={`mailto:${personalInfo.email}`}>
                            Hire Me
                        </Button>
                        <Button variant="outline" href={personalInfo.social.github}>
                            View GitHub
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Right Side - Stat Cards */}
                <motion.div
                    className="grid grid-cols-1 gap-6"
                    variants={slideInRight}
                    initial="hidden"
                    animate="visible"
                >
                    {stats.map((stat, index) => (
                        <StatCard key={index} stat={stat} delay={index * 0.2} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function StatCard({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (!hasAnimated) {
            const timer = setTimeout(() => {
                setHasAnimated(true);
            }, delay * 1000 + 1000);
            return () => clearTimeout(timer);
        }
    }, [delay, hasAnimated]);

    useEffect(() => {
        if (hasAnimated) {
            const target = parseInt(stat.value.replace(/\D/g, '')) || 0;
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    setCount(target);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }
    }, [hasAnimated, stat.value]);

    const isDecimal = stat.value.includes('.');
    const hasPlus = stat.value.includes('+');

    const displayValue = isDecimal
        ? `${(count / 10).toFixed(1)}${hasPlus ? '+' : ''}`
        : `${count}${hasPlus ? '+' : ''}`;

    return (
        <motion.div
            className="bg-bg-card border border-border rounded-xl p-6 hover:border-accent transition-colors duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
            <div className="flex items-center gap-4">
                <span className="text-5xl">{stat.icon}</span>
                <div>
                    <div className="text-4xl font-bold text-accent mb-1">
                        {hasAnimated ? displayValue : '0'}
                    </div>
                    <div className="text-text-secondary">{stat.label}</div>
                </div>
            </div>
        </motion.div>
    );
}
