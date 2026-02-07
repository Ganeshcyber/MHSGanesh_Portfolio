"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import Button from "@/components/Button";
import { personalInfo } from "@/lib/data";
import { fadeUp } from "@/lib/motion-variants";

export default function Contact() {
    return (
        <Section id="contact" className="bg-gradient-to-b from-bg-secondary to-bg-primary">
            <motion.div
                className="text-center max-w-4xl mx-auto"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.h2
                    className="text-h2 text-text-primary mb-6"
                    variants={fadeUp}
                >
                    Let&apos;s Build Something That Actually Ships 🚀
                </motion.h2>

                <motion.p
                    className="text-body text-text-secondary mb-12"
                    variants={fadeUp}
                >
                    I&apos;m always excited to work on innovative projects and collaborate with talented teams.
                    Whether you need a Flutter expert or want to discuss your next big idea, let&apos;s connect!
                </motion.p>

                <motion.div
                    className="flex flex-wrap justify-center gap-4 mb-12"
                    variants={fadeUp}
                >
                    <Button variant="primary" href={`mailto:${personalInfo.email}`}>
                        📧 Email Me
                    </Button>
                    <Button variant="outline" href={personalInfo.social.linkedin}>
                        💼 LinkedIn
                    </Button>
                    <Button variant="secondary" href={personalInfo.social.github}>
                        💻 GitHub
                    </Button>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    className="flex justify-center gap-6 pt-8 border-t border-border"
                    variants={fadeUp}
                >
                    {[
                        { name: "YouTube", url: personalInfo.social.youtube, icon: "📺" },
                        { name: "Twitter", url: personalInfo.social.twitter, icon: "🐦" },
                        { name: "Instagram", url: personalInfo.social.instagram, icon: "📸" },
                        { name: "Telegram", url: personalInfo.social.telegram, icon: "✈️" }
                    ].map((social, index) => (
                        <motion.a
                            key={index}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-3xl hover:scale-125 transition-transform duration-300"
                            whileHover={{ y: -4 }}
                        >
                            {social.icon}
                        </motion.a>
                    ))}
                </motion.div>

                {/* Footer */}
                <motion.div
                    className="mt-16 pt-8 border-t border-border text-text-secondary text-sm"
                    variants={fadeUp}
                >
                    <p>© 2024 {personalInfo.name}. All Rights Reserved.</p>
                    <p className="mt-2">Built with Next.js, TypeScript, Tailwind CSS & Framer Motion</p>
                </motion.div>
            </motion.div>
        </Section>
    );
}
