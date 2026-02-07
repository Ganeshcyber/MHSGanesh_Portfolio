"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { achievements } from "@/lib/data";
import { fadeUp } from "@/lib/motion-variants";

export default function Achievements() {
    return (
        <Section className="bg-bg-secondary">
            <motion.div
                className="flex flex-wrap justify-center gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {achievements.map((achievement, index) => (
                    <motion.div
                        key={index}
                        className="bg-bg-card border border-border rounded-xl p-6 flex items-center gap-4 min-w-[280px]"
                        variants={fadeUp}
                        custom={index}
                        whileHover={{ y: -8, borderColor: "#8B5CF6" }}
                        transition={{ duration: 0.3 }}
                    >
                        <span className="text-5xl">{achievement.icon}</span>
                        <div>
                            <div className="text-2xl font-bold text-accent">
                                {achievement.title.includes("Award") ? achievement.title.split(" ")[0] + " " + achievement.title.split(" ")[1] :
                                    achievement.title.includes("Apps") ? "15+" :
                                        achievement.title.includes("Years") ? "Nearly 3+" : achievement.title}
                            </div>
                            <div className="text-text-secondary text-sm">
                                {achievement.title.includes("Award") ? "Best Employee 2024" :
                                    achievement.title.includes("Apps") ? "Apps Published" :
                                        achievement.title.includes("Years") ? "Years Experience" : ""}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </Section>
    );
}
