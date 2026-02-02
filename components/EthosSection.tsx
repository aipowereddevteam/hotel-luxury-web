'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function EthosSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate vertical text letters
            const letters = gsap.utils.toArray('.ethos-letter');
            gsap.fromTo(letters,
                { opacity: 0, x: 20 },
                {
                    opacity: 1,
                    x: 0,
                    stagger: 0.08,
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: 'top 80%',
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="min-h-screen bg-primary py-32 flex items-center">
            <div className="container-wrapper w-full">
                <div className="flex flex-col md:flex-row items-center gap-20">
                    {/* Left: Image Placeholder */}
                    <div className="w-full md:w-1/2 h-[70vh] bg-accent/20 relative rounded-sm overflow-hidden">
                         <div className="absolute inset-0">
                                 <Image
                            src="/images/rajwada_palace_interior2.jpg"
                            alt="Rajwada Interior"
                            fill
                            className="object-cover"
                        />
                         </div>
                    </div>

                    {/* Right: Vertical Text + Description */}
                    <div ref={textRef} className="w-full md:w-1/2 flex gap-12 items-start">
                        {/* Vertical Text */}
                        <div className="flex flex-col font-serif text-6xl md:text-8xl text-text-primary uppercase leading-tight select-none">
                            {'ethos'.split('').map((char, i) => (
                                <span key={i} className="ethos-letter block">{char}</span>
                            ))}
                        </div>

                        {/* Description */}
                        <div className="pt-8 max-w-sm">
                            <motion.h3 
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 1 }}
                                className="font-sans text-xs uppercase tracking-[0.2em] text-text-secondary mb-6"
                            >
                                Design Philosophy
                            </motion.h3>
                            <motion.p 
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="font-serif text-2xl text-text-primary leading-relaxed italic mb-8"
                            >
                                "Understated chic is our design ethos. A canvas of white, framing the spectacular colors of the coast."
                            </motion.p>
                            <motion.a 
                                href="#" 
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.4 }}
                                className="inline-block border-b border-luxury-gold text-luxury-gold hover:text-luxury-black hover:border-luxury-black transition-colors pb-1"
                            >
                                Discover More
                            </motion.a>
                            
                            {/* Badges */}
                             <div className="flex gap-4 mt-12 opacity-50">
                                <div className="w-12 h-12 rounded-full border border-text-secondary flex items-center justify-center text-[10px] text-center">GSTC</div>
                                <div className="w-12 h-12 rounded-full border border-text-secondary flex items-center justify-center text-[10px] text-center">Virtuoso</div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
