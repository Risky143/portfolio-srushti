'use client';

import { motion } from 'framer-motion';

const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#', color: 'hover:text-blue-400' },
    { name: 'Behance', icon: '🎨', url: '#', color: 'hover:text-blue-500' },
    { name: 'Dribbble', icon: '🏀', url: '#', color: 'hover:text-pink-400' },
    { name: 'Instagram', icon: '📷', url: '#', color: 'hover:text-purple-400' },
    { name: 'Medium', icon: '✍️', url: '#', color: 'hover:text-green-400' },
];

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-6 bg-gradient-to-t from-primary/5 to-transparent">
            <div className="max-w-4xl mx-auto text-center">
                {/* Section Title */}
                <motion.h2
                    className="text-4xl md:text-5xl font-bold text-white mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Let&apos;s Create Something Amazing
                </motion.h2>

                <motion.p
                    className="text-gray-400 text-lg mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Have a project in mind? Let&apos;s connect and bring your ideas to life.
                </motion.p>

                {/* Social Links */}
                <motion.div
                    className="flex flex-wrap justify-center gap-6 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    {socialLinks.map((social, index) => (
                        <motion.a
                            key={social.name}
                            href={social.url}
                            className={`flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/20 rounded-full text-gray-300 ${social.color} transition-colors duration-300`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                            whileHover={{ scale: 1.1, y: -5 }}
                        >
                            <span className="text-2xl">{social.icon}</span>
                            <span className="font-medium">{social.name}</span>
                        </motion.a>
                    ))}
                </motion.div>

                {/* Email CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <motion.a
                        href="mailto:hello@srushti.design"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-full hover:shadow-lg hover:shadow-primary/50 transition-shadow duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Get In Touch
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
