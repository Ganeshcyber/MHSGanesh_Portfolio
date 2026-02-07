"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { skills } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/motion-variants";
import { useState } from "react";

export default function Skills() {
    return (
        <Section id="skills" className="bg-bg-primary">
            <motion.h2
                className="text-h2 text-text-primary text-center mb-16"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                Technical Skills
            </motion.h2>

            <motion.div
                className="grid md:grid-cols-2 gap-8"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {Object.entries(skills).map(([category, skillList], index) => (
                    <SkillCategory key={index} category={category} skills={skillList} />
                ))}
            </motion.div>
        </Section>
    );
}

function SkillCategory({ category, skills }: { category: string; skills: { name: string; level: string }[] }) {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <motion.div
            className="bg-bg-card border border-border rounded-xl overflow-hidden"
            variants={fadeUp}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
        >
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full p-6 flex justify-between items-center hover:bg-bg-secondary transition-colors"
            >
                <h3 className="text-2xl font-bold text-text-primary">{category}</h3>
                <motion.span
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-accent text-2xl"
                >
                    ▼
                </motion.span>
            </button>

            <motion.div
                initial={false}
                animate={{ height: isExpanded ? "auto" : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
            >
                <div className="p-6 pt-0 space-y-4">
                    {skills.map((skill, index) => (
                        <div key={index}>
                            <div className="flex justify-between mb-2">
                                <span className="text-text-primary">{skill.name}</span>
                                <span className="text-accent text-sm">{skill.level}</span>
                            </div>
                            <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-accent to-accent-soft"
                                    initial={{ width: 0 }}
                                    whileInView={{
                                        width: skill.level === "Advanced" ? "100%" :
                                            skill.level === "Strong" ? "80%" : "60%"
                                    }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: index * 0.1 }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
