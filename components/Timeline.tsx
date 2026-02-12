'use client';

import { motion } from 'framer-motion';

const experiences = [
    {
        title: 'UX Experience',
        period: '2020 - Present',
        description: 'Led user experience design for multiple web and mobile applications, conducting user research and creating intuitive interfaces.',
        icon: '🎨',
    },
    {
        title: 'Product Design',
        period: '2019 - 2020',
        description: 'Designed end-to-end product experiences, from wireframes to high-fidelity prototypes, collaborating with cross-functional teams.',
        icon: '💼',
    },
    {
        title: 'Visual Design',
        period: '2018 - 2019',
        description: 'Created brand identities, marketing materials, and digital assets for various clients across different industries.',
        icon: '✨',
    },
];

export default function Timeline() {
    return (
        <section id="timeline" className="min-h-screen py-24 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <motion.h2
                    className="text-4xl md:text-5xl font-bold text-white text-center mb-20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Timeline
                </motion.h2>

                {/* Timeline Items */}
                <div className="relative">
                    {/* Center line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary/50 via-primary/30 to-transparent hidden md:block" />

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                            >
                                {/* Content Card */}
                                <div className="flex-1 w-full">
                                    <motion.div
                                        className="bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20 rounded-2xl p-6 md:p-8 backdrop-blur-sm"
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="flex items-start gap-4">
                                            <motion.div
                                                className="text-4xl"
                                                animate={{
                                                    rotate: [0, 10, -10, 0],
                                                }}
                                                transition={{
                                                    duration: 4,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                    delay: index * 0.5,
                                                }}
                                            >
                                                {exp.icon}
                                            </motion.div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                                                <p className="text-primary font-semibold mb-3">{exp.period}</p>
                                                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Center dot */}
                                <motion.div
                                    className="hidden md:block w-4 h-4 bg-primary rounded-full border-4 border-background z-10"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                                />

                                {/* Spacer for alternating layout */}
                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
