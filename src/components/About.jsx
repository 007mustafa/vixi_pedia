import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Lightbulb } from 'lucide-react';

const About = () => {
    return (
        <section id="about" style={{ padding: '100px 0', position: 'relative' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '5rem' }}
                >
                    <h2 style={{
                        fontSize: '2.5rem',
                        marginBottom: '1rem',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem'
                    }}>
                        About <span className="text-brand-purple">Vixipedia</span>
                    </h2>
                    <div style={{ width: '60px', height: '4px', background: 'var(--color-neon-blue)', margin: '0 auto', borderRadius: '2px' }}></div>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem',
                    alignItems: 'center'
                }}>
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ccd6f6' }}>
                            At <span className="text-neon-blue">Vixipedia</span>, we are architects of the digital future. We don't just build websites or run campaigns; we create immersive digital ecosystems that propel brands into the next era of innovation.
                        </p>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#8892b0' }}>
                            Founded on the principles of futuristic design and intelligent automation, our mission is to bridge the gap between human creativity and artificial intelligence. We empower businesses to scale effortlessly while maintaining a distinct, human-centric brand identity.
                        </p>

                        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <h3 style={{ fontSize: '2rem', color: 'var(--color-brand-purple)', margin: 0 }}>50+</h3>
                                <span style={{ color: '#8892b0', fontSize: '0.9rem' }}>Projects Completed</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <h3 style={{ fontSize: '2rem', color: 'var(--color-neon-blue)', margin: 0 }}>98%</h3>
                                <span style={{ color: '#8892b0', fontSize: '0.9rem' }}>Client Satisfaction</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual/Cards */}
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {[
                            { icon: <Users size={24} />, title: 'User-Centric', desc: 'Designs that prioritize user experience and engagement.' },
                            { icon: <Target size={24} />, title: 'Result-Driven', desc: 'Strategies focused on measurable growth and ROI.' },
                            { icon: <Lightbulb size={24} />, title: 'Innovation First', desc: 'Always ahead of the curve with the latest tech.' }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
                                style={{
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    padding: '1.5rem',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1.5rem',
                                    backdropFilter: 'blur(5px)',
                                    transition: 'transform 0.3s ease, border-color 0.3s ease'
                                }}
                                whileHover={{ x: 10, borderColor: 'var(--color-neon-blue)' }}
                            >
                                <div style={{
                                    padding: '12px',
                                    background: 'rgba(123, 97, 255, 0.1)',
                                    borderRadius: '8px',
                                    color: 'var(--color-brand-purple)'
                                }}>
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>{item.title}</h4>
                                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#8892b0' }}>{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
