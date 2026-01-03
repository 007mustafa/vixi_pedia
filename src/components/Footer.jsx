import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Instagram, Linkedin, Github, Send, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ position: 'relative', backgroundColor: '#020617', borderTop: '1px solid rgba(123, 97, 255, 0.1)', zIndex: 10 }}>
            {/* Main Footer Content */}
            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>

                    {/* Brand Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                            VIXI<span className="text-brand-purple">PEDIA</span>
                        </h3>
                        <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                            Architecting the digital future with AI-driven strategies and immersive web experiences.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                                <a key={i} href="#" style={{ color: '#94a3b8', transition: 'color 0.3s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-neon-blue)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h4 style={{ color: 'white', marginBottom: '1.5rem', fontWeight: 600 }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.3s' }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand-purple)'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div>
                        <h4 style={{ color: 'white', marginBottom: '1.5rem', fontWeight: 600 }}>Stay Updated</h4>
                        <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>
                            Subscribe to our newsletter for the latest AI trends and insights.
                        </p>
                        <form style={{ display: 'flex', gap: '0.5rem' }} onSubmit={(e) => e.preventDefault()}>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    style={{
                                        width: '100%',
                                        padding: '10px 10px 10px 36px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '6px',
                                        color: 'white',
                                        outline: 'none'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--color-brand-purple)'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                                />
                            </div>
                            <button type="submit" style={{
                                backgroundColor: 'var(--color-brand-purple)',
                                border: 'none',
                                borderRadius: '6px',
                                width: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'white'
                            }}>
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* News Ticker Line */}
            <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                overflow: 'hidden',
                padding: '10px 0',
                display: 'flex',
                alignItems: 'center',
                position: 'relative'
            }}>
                <div style={{
                    backgroundColor: 'var(--color-neon-blue)',
                    color: '#000',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    marginLeft: '1rem',
                    marginRight: '1rem',
                    zIndex: 10,
                    whiteSpace: 'nowrap',
                    boxShadow: '0 0 10px rgba(0, 243, 255, 0.5)'
                }}>
                    LATEST NEWS
                </div>
                <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                    <motion.div
                        animate={{ x: ['0%', '-100%'] }}
                        transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                        style={{ display: 'inline-flex', gap: '4rem', paddingLeft: '2rem' }}
                    >
                        {[
                            "🚀 Vixipedia launches new AI-powered analytics dashboard.",
                            "🏆 Awarded 'Best Digital Agency 2024' by TechWeekly.",
                            "💡 New case study: How we scaled a startup to 1M users in 3 months.",
                            "🤖 Exploring the future of Generative AI in web design.",
                            "🚀 Vixipedia launches new AI-powered analytics dashboard.",
                            "🏆 Awarded 'Best Digital Agency 2024' by TechWeekly."
                        ].map((text, i) => (
                            <span key={i} style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{text}</span>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Copyright */}
            <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                padding: '1.5rem',
                textAlign: 'center',
                color: '#64748b',
                fontSize: '0.875rem'
            }}>
                &copy; {new Date().getFullYear()} Vixipedia. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
