'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const videoContainerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true); // Must start muted for browser autoplay
    const [userInteracted, setUserInteracted] = useState(false);

    useEffect(() => {
        if (!videoContainerRef.current || !contentRef.current) return;

        const ctx = gsap.context(() => {
            // Video shrink and move to right corner on scroll
            gsap.to(videoContainerRef.current, {
                scrollTrigger: {
                    trigger: contentRef.current,
                    start: 'top bottom',
                    end: 'top top',
                    scrub: 1,
                    onEnter: () => {
                        // Mute video when scrolling away from hero
                        if (videoRef.current) {
                            videoRef.current.muted = true;
                        }
                    },
                    onLeaveBack: () => {
                        // Unmute video when scrolling back to hero (if user has interacted)
                        if (videoRef.current && userInteracted) {
                            videoRef.current.muted = false;
                        }
                    },
                },
                scale: 0.25,
                x: '155%',
                y: '-50%',
                borderRadius: '16px',
                ease: 'power2.inOut',
            });
        });

        return () => ctx.revert();
    }, [userInteracted]);

    const handleFirstClick = () => {
        if (!userInteracted && videoRef.current) {
            // First click: unmute and play
            videoRef.current.muted = false;
            setIsMuted(false);
            setUserInteracted(true);
        } else {
            // Subsequent clicks: toggle mute
            toggleMute();
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <>
            {/* Video Hero Section */}
            <section className="relative h-screen w-full overflow-hidden">
                <div
                    ref={videoContainerRef}
                    onClick={handleFirstClick}
                    className="fixed top-0 left-0 h-screen w-full z-20 origin-center cursor-pointer group"
                    style={{ transformOrigin: 'center center' }}
                >
                    {/* Video Background */}
                    <video
                        ref={videoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                    >
                        <source
                            src="https://www.casangelina.com/wp-content/themes/casangelina/assets/video/home2025fhd.mp4"
                            type="video/mp4"
                        />
                    </video>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30" />

                    {/* Audio Status Indicator - Shows when muted */}
                    {isMuted && !userInteracted && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
                        >
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 1, 1, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                                className="bg-luxury-gold/90 text-luxury-black px-8 py-4 rounded-full text-lg font-sans uppercase tracking-wider flex items-center gap-3 shadow-2xl"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                </svg>
                                Click for Sound
                            </motion.div>
                        </motion.div>
                    )}

                    {/* Sound Icon Indicator in Corner */}
                    <div className="absolute top-8 right-8 z-20">
                        <motion.div
                            animate={{ scale: isMuted ? [1, 1.2, 1] : 1 }}
                            transition={{ duration: 1.5, repeat: isMuted ? Infinity : 0 }}
                            className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/40 flex items-center justify-center text-white shadow-lg"
                        >
                            {isMuted ? (
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                                </svg>
                            ) : (
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                </svg>
                            )}
                        </motion.div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex h-full items-center justify-center pointer-events-none">
                        <div className="text-center px-6">
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 2.5, ease: 'easeOut' }}
                                className="font-serif text-5xl md:text-6xl lg:text-7xl tracking-wide text-white mb-6"
                            >
                                Where Heritage Meets Serenity
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 2.5, delay: 0.3, ease: 'easeOut' }}
                                className="font-sans text-sm md:text-base uppercase tracking-widest text-white/90"
                            >
                                Experience timeless Indian luxury and warm hospitality
                            </motion.p>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 2 }}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
                    >
                        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2">
                            <motion.div
                                animate={{ y: [0, 12, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                                className="w-1 h-2 bg-white/70 rounded-full"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Sections */}
            <div ref={contentRef} className="relative z-30 bg-luxury-cream">
                {/* Section 1: Beyond Limits */}
                <section className="min-h-screen flex items-center justify-start bg-luxury-cream py-32">
                    <div className="container-wrapper">
                        <div className="max-w-2xl">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.2 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="font-serif text-6xl md:text-7xl lg:text-8xl text-luxury-black mb-8 tracking-tight leading-none">
                                    Discover
                                    <br />
                                    <span className="text-luxury-black/40">The Essence of India.</span>
                                </h2>
                                <p className="font-sans text-lg md:text-xl text-luxury-black/70 leading-relaxed mb-8">
                                    Where ancient wisdom meets modern luxury. Experience a journey through
                                    India's rich heritage, where every moment celebrates our timeless
                                    traditions and warm hospitality.
                                </p>
                                <div className="w-16 h-0.5 bg-luxury-gold"></div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Section 2: The Experience */}
                <section className="min-h-screen flex items-center justify-center py-32 bg-luxury-black text-white">
                    <div className="container-wrapper">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="font-serif text-5xl md:text-6xl mb-6 tracking-tight">
                                    Atithi Devo Bhava
                                </h3>
                                <p className="font-sans text-lg text-white/80 leading-relaxed">
                                    "Guest is God" - This ancient Indian philosophy guides every detail,
                                    every gesture, every moment. Our commitment to excellence is woven into
                                    the fabric of our heritage.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="space-y-8"
                            >
                                <div className="border-l-2 border-luxury-gold pl-6">
                                    <h4 className="font-serif text-2xl mb-3">Royal Heritage</h4>
                                    <p className="text-white/70">
                                        Each suite reflects India's princely legacy with handcrafted details and regal aesthetics.
                                    </p>
                                </div>
                                <div className="border-l-2 border-luxury-gold pl-6">
                                    <h4 className="font-serif text-2xl mb-3">Warm Hospitality</h4>
                                    <p className="text-white/70">
                                        Experience the legendary warmth of Indian service, where every guest is family.
                                    </p>
                                </div>
                                <div className="border-l-2 border-luxury-gold pl-6">
                                    <h4 className="font-serif text-2xl mb-3">Soulful Experiences</h4>
                                    <p className="text-white/70">
                                        From yoga at sunrise to cultural evenings, create memories steeped in Indian tradition.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Section 3: Call to Action */}
                <section className="min-h-screen flex items-center justify-center py-32 bg-luxury-cream">
                    <div className="container-wrapper text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="font-serif text-5xl md:text-6xl lg:text-7xl text-luxury-black mb-8 tracking-tight">
                                Begin Your Indian Sojourn
                            </h3>
                            <p className="font-sans text-xl text-luxury-black/70 mb-12 max-w-2xl mx-auto leading-relaxed">
                                Immerse yourself in the magic of India, where every stay becomes
                                a celebration of culture, comfort, and unforgettable moments.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="font-sans px-12 py-4 bg-luxury-black text-white uppercase tracking-widest text-sm hover:bg-luxury-gold transition-colors duration-300"
                            >
                                Reserve Your Stay
                            </motion.button>
                        </motion.div>
                    </div>
                </section>
            </div>
        </>
    );
}
