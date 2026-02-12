'use client';

import { motion } from 'framer-motion';

export default function Testimonial() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20 rounded-3xl p-8 md:p-12 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Decorative quotes */}
                    <motion.div
                        className="absolute top-4 left-4 text-6xl text-primary/20"
                        animate={{
                            rotate: [0, -10, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        &ldquo;
                    </motion.div>
                    <motion.div
                        className="absolute bottom-4 right-4 text-6xl text-primary/20"
                        animate={{
                            rotate: [0, 10, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2,
                        }}
                    >
                        &rdquo;
                    </motion.div>

                    {/* Quote */}
                    <motion.p
                        className="text-2xl md:text-3xl text-white font-medium mb-6 relative z-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Design is not just what it looks like and feels like. Design is how it works.
                    </motion.p>

                    {/* Author */}
                    <motion.p
                        className="text-primary font-semibold text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        - Steve Jobs
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
