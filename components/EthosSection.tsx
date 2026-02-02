'use client';

import { motion } from 'framer-motion';
import RevealText from './RevealText';

export default function EthosSection() {
    return (
        <section className="min-h-screen bg-luxury-cream py-32">
            <div className="container-wrapper">
                {/* Main Grid */}
                <div className="grid md:grid-cols-2 gap-20 mb-20">
                    {/* Ethos Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        viewport={{ once: true }}
                    >
                        <RevealText>
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-widest mb-8 text-luxury-black uppercase">
                                <span className="reveal-line">
                                    <span className="reveal-line-inner elegant-underline">E t h o s</span>
                                </span>
                            </h2>
                        </RevealText>
                        <RevealText delay={200}>
                            <div className="space-y-6 text-luxury-black/80 leading-relaxed">
                                <p className="text-lg reveal-line">
                                    <span className="reveal-line-inner" style={{ fontFamily: 'var(--font-elegant)' }}>
                                        Indian craftsmanship is our design ethos, where every thread, every carving,
                                        and every detail tells a story of our rich heritage.
                                    </span>
                                </p>
                                <p className="text-lg reveal-line">
                                    <span className="reveal-line-inner" style={{ fontFamily: 'var(--font-elegant)' }}>
                                        We ensure everything about your stay reflects the soul of India, from hand-block
                                        printed textiles adorning your room to the intricate marble inlay work that adorns
                                        our spaces.
                                    </span>
                                </p>
                                <p className="text-lg reveal-line">
                                    <span className="reveal-line-inner" style={{ fontFamily: 'var(--font-elegant)' }}>
                                        Traditional architecture meets contemporary comfort. Our property is a modern
                                        sanctuary that honors age-old design principles, where guests rediscover the
                                        art of slow living and mindful moments.
                                    </span>
                                </p>
                            </div>
                        </RevealText>
                    </motion.div>

                    {/* Taste Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <RevealText delay={400}>
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-widest mb-8 text-luxury-black uppercase">
                                <span className="reveal-line">
                                    <span className="reveal-line-inner elegant-underline">T a s t e</span>
                                </span>
                            </h2>
                        </RevealText>
                        <RevealText delay={600}>
                            <div className="space-y-6 text-luxury-black/80 leading-relaxed">
                                <p className="text-lg reveal-line">
                                    <span className="reveal-line-inner" style={{ fontFamily: 'var(--font-elegant)' }}>
                                        Authentic Indian flavors, elevated with love. From royal Rajasthani thalis to
                                        coastal delicacies, every dish celebrates India's culinary heritage.
                                    </span>
                                </p>
                                <p className="text-lg reveal-line">
                                    <span className="reveal-line-inner" style={{ fontFamily: 'var(--font-elegant)' }}>
                                        Our chefs honor traditional recipes passed down through generations, while
                                        using locally-sourced spices, organic ingredients, and time-honored cooking
                                        techniques.
                                    </span>
                                </p>
                                <p className="text-lg reveal-line">
                                    <span className="reveal-line-inner" style={{ fontFamily: 'var(--font-elegant)' }}>
                                        From chai at sunrise to elaborate thalis for dinner, every meal takes you on a
                                        culinary journey through India's regional cuisines and time-honored food traditions.
                                    </span>
                                </p>
                            </div>
                        </RevealText>
                    </motion.div>
                </div>

                {/* Amenity Icons */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-5 gap-8 pt-20 border-t border-luxury-black/10"
                >
                    <div className="text-center">
                        <div className="text-4xl mb-3">🧘</div>
                        <p className="font-sans text-sm uppercase tracking-wider text-luxury-black/60">
                            Wellbeing
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl mb-3">🏊</div>
                        <p className="font-sans text-sm uppercase tracking-wider text-luxury-black/60">
                            Pool
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl mb-3">🏖️</div>
                        <p className="font-sans text-sm uppercase tracking-wider text-luxury-black/60">
                            Beach
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl mb-3">🍽️</div>
                        <p className="font-sans text-sm uppercase tracking-wider text-luxury-black/60">
                            Concierge
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl mb-3">⛵</div>
                        <p className="font-sans text-sm uppercase tracking-wider text-luxury-black/60">
                            Private Boats
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
