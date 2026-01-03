import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Bot, Code } from 'lucide-react';

const services = [
    {
        title: 'Social Media Marketing',
        description: 'Strategic campaigns that amplify your brand voice and engage your audience across all platforms.',
        icon: <Share2 size={30} color="#1DB5F3" />,
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop'
    },
    {
        title: 'AI Automation',
        description: 'Streamline operations with cutting-edge AI solutions, chatbots, and workflow automation.',
        icon: <Bot size={30} color="#1DB5F3" />,
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop'
    },
    {
        title: 'Development',
        description: 'Custom web and software development tailored to scale your business and enhance user experience.',
        icon: <Code size={30} color="#1DB5F3" />,
        image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000&auto=format&fit=crop'
    },
];

const Card = ({ title, description, icon, image, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, translateY: -5 }}
            style={{
                background: 'rgba(17, 34, 64, 0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                border: '1px solid rgba(29, 181, 243, 0.3)',
                overflow: 'hidden',
                boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.5)',
                cursor: 'pointer',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} />
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(17, 34, 64, 0.9))' }}></div>
                <div style={{ position: 'absolute', bottom: '15px', right: '15px', background: 'rgba(10, 25, 47, 0.8)', padding: '10px', borderRadius: '50%', border: '1px solid #1DB5F3' }}>
                    {icon}
                </div>
            </div>

            <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#e6f1ff' }}>{title}</h3>
                <p style={{ color: '#8892b0', lineHeight: '1.6', fontSize: '0.95rem' }}>{description}</p>
            </div>
        </motion.div>
    );
};

const Services = () => {
    return (
        <section id="services" style={{ padding: '100px 0', backgroundColor: 'transparent' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: '2.5rem',
                        textAlign: 'center',
                        marginBottom: '4rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        color: '#1DB5F3'
                    }}
                >
                    Our Services
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service, index) => (
                        <Card key={index} {...service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
