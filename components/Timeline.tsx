"use client";

import { motion } from "framer-motion";

interface TimelineItem {
    company: string;
    role: string;
    duration: string;
    highlights: string[];
}

interface TimelineProps {
    items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
    return (
        <div className="relative">
            {/* Vertical line */}
            <motion.div
                className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ transformOrigin: "top" }}
            />

            {items.map((item, index) => (
                <motion.div
                    key={index}
                    className={`relative mb-12 ${index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                        }`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                    {/* Dot */}
                    <motion.div
                        className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-accent rounded-full -translate-x-1.5 md:-translate-x-2"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-accent rounded-full"
                            animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.div>

                    <div className="ml-8 md:ml-0 bg-bg-card border border-border rounded-xl p-6">
                        <h3 className="text-2xl font-bold text-text-primary mb-1">{item.company}</h3>
                        <p className="text-accent font-semibold mb-2">{item.role}</p>
                        <p className="text-text-secondary text-sm mb-4">{item.duration}</p>
                        <ul className="space-y-2">
                            {item.highlights.map((highlight, i) => (
                                <li key={i} className="text-text-secondary flex items-start">
                                    <span className="text-accent mr-2">▸</span>
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
