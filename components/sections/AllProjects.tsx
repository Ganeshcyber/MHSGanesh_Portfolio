"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Section from "@/components/Section";
import Button from "@/components/Button";
import { allProjects } from "@/lib/data";
import { fadeUp } from "@/lib/motion-variants";
import { useState } from "react";

export default function AllProjects() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [filter, setFilter] = useState<string>("All");

    const categories = ["All", "Published", "Web", "Integration"];

    const filteredProjects = filter === "All"
        ? allProjects
        : allProjects.filter(p => p.category === filter);

    return (
        <Section id="all-projects" className="bg-bg-primary">
            <motion.h2
                className="text-h2 text-text-primary text-center mb-8"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                All Projects
            </motion.h2>

            <motion.p
                className="text-text-secondary text-center mb-8"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                25 total projects across mobile, web, and integration domains
            </motion.p>

            <div className="text-center mb-8">
                <Button
                    variant="outline"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    {isExpanded ? "Show Less" : "View All 25 Projects"}
                </Button>
            </div>

            <motion.div
                initial={false}
                animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden"
            >
                {/* Filter Buttons */}
                <div className="flex justify-center gap-4 mb-8 flex-wrap">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${filter === category
                                ? "bg-accent text-white"
                                : "bg-bg-secondary text-text-secondary hover:bg-bg-card border border-border"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="bg-bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all duration-300 group"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ y: -8 }}
                        >
                            {/* Project Image */}
                            {project.image && (
                                <div className="relative w-full h-48 bg-bg-secondary overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Status Badge */}
                                    <div className={`absolute top-3 right-3 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-semibold ${(project.playStoreUrl || project.webUrl)
                                            ? "bg-accent/90"
                                            : project.category === "Integration"
                                                ? "bg-blue-500/90"
                                                : "bg-yellow-500/90"
                                        }`}>
                                        {project.playStoreUrl ? "Published" :
                                            project.webUrl ? "Live" :
                                                project.category === "Integration" ? "Integration" : "Coming Soon"}
                                    </div>
                                </div>
                            )}

                            {/* Project Info */}
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-text-primary flex-1">
                                        {project.name}
                                    </h3>
                                    <span className="text-2xl ml-2">
                                        {project.category === "Published" ? "📱" :
                                            project.category === "Web" ? "🌐" : "🔗"}
                                    </span>
                                </div>
                                <p className="text-text-secondary text-sm mb-4">
                                    {project.description}
                                </p>
                                {project.playStoreUrl && (
                                    <a
                                        href={project.playStoreUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-accent hover:text-accent-soft text-sm font-semibold inline-flex items-center gap-2"
                                    >
                                        Play Store →
                                    </a>
                                )}
                                {project.webUrl && (
                                    <a
                                        href={project.webUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-accent hover:text-accent-soft text-sm font-semibold inline-flex items-center gap-2 ml-4"
                                    >
                                        Website →
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
