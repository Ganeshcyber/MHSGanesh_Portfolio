"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Section from "@/components/Section";
import Button from "@/components/Button";
import { featuredProjects } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/motion-variants";

export default function FeaturedProjects() {
    return (
        <Section id="projects" className="bg-bg-primary">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.h2
                    className="text-h2 text-text-primary text-center mb-4"
                    variants={fadeUp}
                >
                    Featured Projects
                </motion.h2>
                <motion.p
                    className="text-text-secondary text-center mb-16 max-w-2xl mx-auto"
                    variants={fadeUp}
                >
                    Production-ready applications used by thousands of users
                </motion.p>

                <div className="space-y-16">
                    {featuredProjects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                {/* View All Projects Button */}
                <motion.div
                    className="flex justify-center mt-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <a
                        href="#all-projects"
                        className="group flex items-center gap-3 px-8 py-4 bg-accent hover:bg-accent-soft text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-accent/50"
                    >
                        <span>View All 25 Projects</span>
                        <svg
                            className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </a>
                </motion.div>
            </motion.div>
        </Section>
    );
}

function ProjectCard({ project, index }: { project: typeof featuredProjects[0]; index: number }) {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            className={`grid md:grid-cols-2 gap-8 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
        >
            {/* Image */}
            <motion.div
                className={`${!isEven ? 'md:order-2' : ''} relative`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
            >
                <div className="relative w-full h-[280px] max-w-[400px] mx-auto">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent-soft/20 rounded-2xl blur-xl" />
                    {/* Card frame with fixed size */}
                    <div className="relative w-full h-full bg-bg-card border-2 border-border rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority={index < 2}
                        />
                    </div>
                </div>
            </motion.div>

            {/* Content */}
            <div className={`${!isEven ? 'md:order-1' : ''}`}>
                <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                    {project.type}
                </span>
                <h3 className="text-3xl font-bold text-text-primary mt-2 mb-4">
                    {project.title}
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                    {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                        <span
                            key={i}
                            className="px-3 py-1 bg-bg-secondary border border-border rounded-full text-sm text-text-secondary"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                    {project.playStoreUrl && (
                        <Button variant="primary" href={project.playStoreUrl}>
                            View on Play Store
                        </Button>
                    )}
                    {project.webUrl && (
                        <Button variant="outline" href={project.webUrl}>
                            Visit Website
                        </Button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
