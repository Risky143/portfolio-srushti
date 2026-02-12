'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 py-20">
            {/* Floating decorative elements */}
            <motion.div
                className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
                animate={{
                    y: [0, -30, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"
                animate={{
                    y: [0, 30, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />

            <div className="max-w-4xl mx-auto text-center z-10">
                {/* Greeting */}
                <motion.p
                    className="text-sm md:text-base text-gray-400 mb-4"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Hey There 👋
                </motion.p>

                {/* Main heading */}
                <motion.h1
                    className="text-xl md:text-2xl text-gray-300 mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Welcome to my Creative Space
                </motion.h1>

                {/* Profile Image with floating animation */}
                <motion.div
                    className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <motion.div
                        className="w-full h-full rounded-full overflow-hidden border-4 border-primary/30"
                        animate={{
                            y: [0, -15, 0],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                            <span className="text-6xl md:text-7xl">👤</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Name */}
                <motion.h2
                    className="text-3xl md:text-5xl font-bold text-white mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    I&apos;m Srushti
                </motion.h2>

                {/* Description */}
                <motion.p
                    className="text-gray-400 max-w-2xl mx-auto leading-relaxed text-sm md:text-base px-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    As a UX/UI designer, I believe in the power of design to tell stories and evoke emotions. My work is a blend of creativity, strategy, and a deep understanding of user needs. Let&apos;s create something amazing together!
                </motion.p>

                {/* Scroll indicator */}
                <motion.div
                    className="mt-20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1 }}
                >
                    <motion.div
                        className="w-6 h-10 border-2 border-primary/50 rounded-full mx-auto flex justify-center cursor-pointer"
                        animate={{
                            y: [0, 10, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        whileHover={{ scale: 1.1 }}
                    >
                        <motion.div
                            className="w-1.5 h-3 bg-primary rounded-full mt-2"
                            animate={{
                                y: [0, 12, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
