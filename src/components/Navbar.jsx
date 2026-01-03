import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 100,
                padding: '2rem 4rem', // Increased padding
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'transparent', // Always transparent
                backdropFilter: 'none',
                transition: 'all 0.3s ease'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src="/images/logo.png" alt="Vixipedia Logo" style={{ height: '80px', width: 'auto' }} /> {/* Increased logo size */}
            </div>

            <div style={{ display: 'flex', gap: '3rem' }}>
                {['Services', 'Work', 'Contact'].map((item) => (
                    <motion.a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        whileHover={{ scale: 1.1, color: '#1DB5F3' }}
                        style={{
                            color: '#ccd6f6',
                            fontSize: '1.3rem', // Increased font size
                            fontWeight: '500',
                            position: 'relative',
                            textDecoration: 'none'
                        }}
                    >
                        {item}
                        <motion.span
                            style={{
                                position: 'absolute',
                                bottom: -5,
                                left: 0,
                                width: '100%',
                                height: '2px',
                                background: '#1DB5F3',
                                scaleX: 0
                            }}
                            whileHover={{ scaleX: 1 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.a>
                ))}
            </div>
        </motion.nav>
    );
};

export default Navbar;
