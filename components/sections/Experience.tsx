"use client";

import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import { experience } from "@/lib/data";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion-variants";

export default function Experience() {
    return (
        <Section id="experience" className="bg-bg-secondary">
            <motion.h2
                className="text-h2 text-text-primary text-center mb-16"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                Professional Experience
            </motion.h2>

            <Timeline items={experience} />
        </Section>
    );
}
