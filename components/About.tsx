'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const skills = [
    'Product design',
    'Logo design',
    'Branding',
    'Website design',
    'Mobile App design',
    'Landing page',
];

const processSteps = [
    { name: 'Empathise', index: 0 },
    { name: 'Define', index: 1 },
    { name: 'Ideate', index: 2 },
    { name: 'Prototype', index: 3 },
    { name: 'Test', index: 4 },
];

export default function About() {
    const [activeStep, setActiveStep] = useState(1); // Start with "Define" highlighted

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % processSteps.length);
        }, 3000); // Change every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="about" className="min-h-screen py-24 px-6 relative">
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <motion.h2
                    className="text-4xl md:text-5xl font-bold text-white text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    About me
                </motion.h2>

                {/* Skills Tags */}
                <motion.div
                    className="flex flex-wrap justify-center gap-3 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            className="px-5 py-2 rounded-full border border-gray-600 text-gray-300 text-sm"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, borderColor: '#00BCD4' }}
                        >
                            {skill}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Description */}
                <motion.p
                    className="text-gray-300 text-center max-w-4xl mx-auto leading-relaxed mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    I&apos;m Srushti Dave a UI/UX designer who believes in the power of design to solve real-world problems.
                    My mission is to create intuitive interfaces and engaging experiences that not only look stunning but also
                    feel natural to use. Dive into my portfolio and discover how I turn complex challenges into elegant solutions.
                </motion.p>

                <motion.p
                    className="text-gray-300 text-center max-w-4xl mx-auto leading-relaxed mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    Here is the process i follow:
                </motion.p>

                {/* Design Process Circles */}
                <motion.div
                    className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    {processSteps.map((step) => (
                        <motion.div
                            key={step.name}
                            className={`relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full transition-all duration-500 ${activeStep === step.index
                                ? 'bg-primary text-white scale-110'
                                : 'bg-[#0d3d3d] text-gray-300'
                                }`}
                            animate={{
                                scale: activeStep === step.index ? 1.1 : 1,
                                backgroundColor: activeStep === step.index ? '#00BCD4' : '#0d3d3d',
                            }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="text-lg md:text-xl font-semibold">{step.name}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
