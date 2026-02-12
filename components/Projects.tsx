'use client';

import { motion } from 'framer-motion';

const projects = [
    {
        title: 'Furniture Mobile App',
        description: 'Here is a concept of furniture e-commerce application. Share aesthetically pleasing onboarding screens that gui...',
        image: '🪑',
        bgColor: 'from-green-900/40 to-teal-900/40',
        tags: ['Figma'],
    },
    {
        title: 'Beauty Product App',
        description: 'This is a organic skin care product app, your ultimate destination for organic beauty products.',
        image: '💄',
        bgColor: 'from-orange-900/40 to-amber-900/40',
        tags: ['Figma'],
    },
    {
        title: 'AI Image SaaS - Canva Application',
        description: 'A REAL Software-as-a-Service app with AI features and a payments and credits system using the latest tech stack.',
        image: '👨‍💻',
        bgColor: 'from-purple-900/40 to-indigo-900/40',
        tags: ['Figma'],
    },
    {
        title: 'Animated Apple Iphone 3D Website',
        description: 'This UI is crafted to inspire adventure lovers and provide them with a seamless experience while plann...',
        image: '📱',
        bgColor: 'from-blue-900/40 to-cyan-900/40',
        tags: ['Figma'],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="min-h-screen py-24 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Section Title */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Explore My Creations
                    </h2>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="group relative"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <motion.div
                                className={`relative bg-gradient-to-br ${project.bgColor} border border-primary/20 rounded-3xl p-6 overflow-hidden backdrop-blur-sm h-full`}
                                whileHover={{ scale: 1.02, y: -5 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Project Preview Area */}
                                <div className="bg-gradient-to-br from-teal-800/30 to-teal-900/30 rounded-2xl p-8 mb-6 min-h-[200px] flex items-center justify-center">
                                    <motion.div
                                        className="text-8xl"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {project.image}
                                    </motion.div>
                                </div>

                                {/* Project Info */}
                                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                                <p className="text-gray-400 mb-6 leading-relaxed text-sm line-clamp-2">
                                    {project.description}
                                </p>

                                {/* Footer with Tag and View Link */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-2">
                                        {project.tags.map((tag, tagIndex) => (
                                            <span
                                                key={tagIndex}
                                                className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full border border-primary/30 flex items-center gap-1"
                                            >
                                                <span className="text-xs">🎨</span> {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <motion.a
                                        href="#"
                                        className="text-primary hover:text-primary-light flex items-center gap-1 text-sm font-medium"
                                        whileHover={{ x: 5 }}
                                    >
                                        View <span className="text-lg">→</span>
                                    </motion.a>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Projects Button */}
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <motion.a
                        href="#"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="text-xl">⚡</span>
                        View all projects
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
