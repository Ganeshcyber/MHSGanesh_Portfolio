"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import Card from "@/components/Card";
import { whatIBuild } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/motion-variants";

export default function WhatIBuild() {
    return (
        <Section id="what-i-build" className="bg-bg-secondary">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.h2
                    className="text-h2 text-text-primary text-center mb-16"
                    variants={fadeUp}
                >
                    What I Build
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {whatIBuild.map((item, index) => (
                        <Card key={index} className="text-center group">
                            <motion.div
                                className="text-6xl mb-4"
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                            >
                                {item.icon}
                            </motion.div>
                            <h3 className="text-2xl font-bold text-text-primary mb-3">
                                {item.title}
                            </h3>
                            <p className="text-text-secondary leading-relaxed">
                                {item.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
