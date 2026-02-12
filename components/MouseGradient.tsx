'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function MouseGradient() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <motion.div
            className="fixed pointer-events-none z-0"
            style={{
                width: '600px',
                height: '600px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0, 188, 212, 0.15) 0%, rgba(0, 172, 193, 0.08) 40%, transparent 70%)',
                filter: 'blur(60px)',
                left: mousePosition.x - 300,
                top: mousePosition.y - 300,
            }}
            animate={{
                left: mousePosition.x - 300,
                top: mousePosition.y - 300,
            }}
            transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
            }}
        />
    );
}
