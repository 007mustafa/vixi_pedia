import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ExternalLink } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: "Project Alpha",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
        desc: "Next-gen Analytics Platform",
        details: "Project Alpha represents a leap forward in data visualization. We built a comprehensive analytics dashboard that processes millions of data points in real-time. The challenge was to create an interface that was both powerful and intuitive. Using React and D3.js, we delivered a solution that increased user data retention by 40%."
    },
    {
        id: 2,
        title: "Neon Brand",
        image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1000&auto=format&fit=crop",
        desc: "Viral Marketing Strategy",
        details: "For Neon Brand, we crafted a high-octane social media campaign that went viral within 48 hours. By leveraging AI-driven trend analysis and creating visually stunning, shareable content, we boosted their brand awareness by 200%. This project involved a mix of video production, influencer partnerships, and algorithmic targeting."
    },
    {
        id: 3,
        title: "Cyber Systems",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop",
        desc: "Full-stack SaaS Solution",
        details: "Cyber Systems needed a robust SaaS platform to manage their secure communications. We developed a full-stack solution using Node.js and a custom encrypted database. The result is a seamless, secure, and scalable platform that now serves over 10,000 enterprise users worldwide."
    },
    {
        id: 4,
        title: "AI Vision",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
        desc: "Computer Vision Interface",
        details: "AI Vision is a pioneering project in the field of computer vision. We designed the frontend interface for an AI model that detects anomalies in manufacturing lines. The UI provides real-time feedback and heatmaps, allowing operators to identify issues instantly. This reduced production downtime by 15%."
    }
];

const ThreeDSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedSlide, setSelectedSlide] = useState(null);

    const nextSlide = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const handleSlideClick = (index) => {
        const diff = (index - currentIndex + slides.length) % slides.length;
        if (diff === 0) {
            setSelectedSlide(slides[index]);
        } else {
            setCurrentIndex(index);
        }
    };

    const getSlideStyle = (index) => {
        const diff = (index - currentIndex + slides.length) % slides.length;

        if (diff === 0) {
            // Center slide
            return {
                zIndex: 10,
                opacity: 1,
                scale: 1,
                x: 0,
                rotateY: 0,
                filter: 'brightness(1.1)',
                cursor: 'pointer'
            };
        } else if (diff === 1 || diff === - (slides.length - 1)) {
            // Right slide
            return {
                zIndex: 5,
                opacity: 0.6,
                scale: 0.8,
                x: 300,
                rotateY: -25,
                filter: 'brightness(0.5)',
                cursor: 'pointer'
            };
        } else if (diff === slides.length - 1 || diff === -1) {
            // Left slide
            return {
                zIndex: 5,
                opacity: 0.6,
                scale: 0.8,
                x: -300,
                rotateY: 25,
                filter: 'brightness(0.5)',
                cursor: 'pointer'
            };
        } else {
            // Hidden slides
            return {
                zIndex: 0,
                opacity: 0,
                scale: 0.5,
                x: 0,
                rotateY: 0,
                filter: 'brightness(0)'
            };
        }
    };

    return (
        <section id="work" style={{ padding: '100px 0', overflow: 'hidden', perspective: '1000px', minHeight: '800px', position: 'relative' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2.5rem', marginBottom: '4rem', color: 'var(--color-neon-blue)' }}
                >
                    Featured Work
                </motion.h2>

                <div style={{ position: 'relative', height: '500px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

                    {slides.map((slide, index) => {
                        const style = getSlideStyle(index);
                        return (
                            <motion.div
                                key={slide.id}
                                animate={style}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                onClick={() => handleSlideClick(index)}
                                style={{
                                    position: 'absolute',
                                    width: '600px',
                                    height: '400px',
                                    background: '#112240',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                    border: '1px solid #0D8EC7',
                                    transformStyle: 'preserve-3d'
                                }}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    style={{ width: '100%', height: '70%', objectFit: 'cover' }}
                                />
                                <div style={{ padding: '20px', textAlign: 'left', background: 'rgba(17, 34, 64, 0.95)' }}>
                                    <h3 style={{ color: '#ccd6f6', margin: '0 0 10px 0' }}>{slide.title}</h3>
                                    <p style={{ color: 'var(--color-neon-blue)', margin: 0 }}>{slide.desc}</p>
                                </div>
                            </motion.div>
                        );
                    })}

                    <button
                        onClick={prevSlide}
                        style={{
                            position: 'absolute',
                            left: '5%',
                            background: 'rgba(10, 25, 47, 0.8)',
                            border: '1px solid var(--color-neon-blue)',
                            color: 'var(--color-neon-blue)',
                            padding: '15px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            zIndex: 20,
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(29, 181, 243, 0.1)'}
                        onMouseLeave={(e) => e.target.style.background = 'rgba(10, 25, 47, 0.8)'}
                    >
                        <ChevronLeft size={30} />
                    </button>
                    <button
                        onClick={nextSlide}
                        style={{
                            position: 'absolute',
                            right: '5%',
                            background: 'rgba(10, 25, 47, 0.8)',
                            border: '1px solid var(--color-neon-blue)',
                            color: 'var(--color-neon-blue)',
                            padding: '15px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            zIndex: 20,
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(29, 181, 243, 0.1)'}
                        onMouseLeave={(e) => e.target.style.background = 'rgba(10, 25, 47, 0.8)'}
                    >
                        <ChevronRight size={30} />
                    </button>
                </div>
            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedSlide && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedSlide(null)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'rgba(0, 0, 0, 0.8)',
                            backdropFilter: 'blur(8px)',
                            zIndex: 100,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '20px'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                background: '#112240',
                                width: '100%',
                                maxWidth: '800px',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                border: '1px solid var(--color-brand-purple)',
                                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                            }}
                        >
                            <div style={{ position: 'relative', height: '300px' }}>
                                <img
                                    src={selectedSlide.image}
                                    alt={selectedSlide.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <button
                                    onClick={() => setSelectedSlide(null)}
                                    style={{
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px',
                                        background: 'rgba(0, 0, 0, 0.5)',
                                        border: 'none',
                                        color: 'white',
                                        padding: '8px',
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div style={{ padding: '40px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                                    <div>
                                        <h3 style={{ fontSize: '2rem', margin: '0 0 10px 0', color: 'white' }}>{selectedSlide.title}</h3>
                                        <p style={{ color: 'var(--color-neon-blue)', fontSize: '1.1rem', margin: 0 }}>{selectedSlide.desc}</p>
                                    </div>
                                    <button style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        background: 'transparent',
                                        border: '1px solid var(--color-brand-purple)',
                                        color: 'var(--color-brand-purple)',
                                        padding: '10px 20px',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        fontWeight: 500
                                    }}>
                                        View Project <ExternalLink size={16} />
                                    </button>
                                </div>

                                <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '20px' }}></div>

                                <p style={{ color: '#ccd6f6', lineHeight: '1.8', fontSize: '1.1rem' }}>
                                    {selectedSlide.details}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default ThreeDSlider;
