'use client';

import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="py-8 px-4 border-t border-primary/10">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="flex flex-col md:flex-row justify-between items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Copyright */}
                    <p className="text-gray-500 text-sm">
                        © 2026 Srushti. All rights reserved.
                    </p>

                    {/* Links */}
                    <div className="flex gap-6">
                        <motion.a
                            href="#about"
                            className="text-gray-500 hover:text-primary transition-colors duration-300 text-sm"
                            whileHover={{ y: -2 }}
                        >
                            About
                        </motion.a>
                        <motion.a
                            href="#timeline"
                            className="text-gray-500 hover:text-primary transition-colors duration-300 text-sm"
                            whileHover={{ y: -2 }}
                        >
                            Timeline
                        </motion.a>
                        <motion.a
                            href="#projects"
                            className="text-gray-500 hover:text-primary transition-colors duration-300 text-sm"
                            whileHover={{ y: -2 }}
                        >
                            Projects
                        </motion.a>
                        <motion.a
                            href="#contact"
                            className="text-gray-500 hover:text-primary transition-colors duration-300 text-sm"
                            whileHover={{ y: -2 }}
                        >
                            Contact
                        </motion.a>
                    </div>

                    {/* Made with love */}
                    <motion.p
                        className="text-gray-500 text-sm flex items-center gap-2"
                        animate={{
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        Made with <span className="text-red-500">❤️</span>
                    </motion.p>
                </motion.div>
            </div>
        </footer>
    );
}
