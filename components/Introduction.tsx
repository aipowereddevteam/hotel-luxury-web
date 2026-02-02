'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function Introduction() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

    return (
        <section ref={containerRef} className="min-h-[80vh] flex items-center bg-secondary overflow-hidden py-24 relative">
             <div className="container-wrapper mx-auto h-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 relative z-10 px-4">
                {/* Left: Image (Parallax) */}
                <div className="w-full md:w-1/2 h-[50vh] md:h-[70vh] relative overflow-hidden">
                    <motion.div style={{ y: y1 }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
                        <Image
                            src="/images/rajwada_palace_interior.jpg"
                            alt="Rajwada Interior"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>

                {/* Right: Content */}
                <div className="w-full md:w-1/2 text-luxury-black">
                     <span className="block text-xs md:text-sm uppercase tracking-widest mb-4 md:mb-6 text-luxury-gold">
                        The Essence of Royalty
                     </span>
                    <h2 className="font-serif text-4xl md:text-6xl mb-6 md:mb-8 leading-tight">
                        Tastemakers of <br />
                        <span className="italic">Heritage Luxury</span>
                    </h2>
                    <div className="space-y-6 font-sans text-sm md:text-base leading-relaxed text-luxury-black/70">
                        <p>
                            Nestled in the heart of the Golden City, Rajwada offers a sublime slice of royal heritage.
                        </p>
                        <p>
                            An escape from the ordinary, where intricate sandstone architecture meets the vibrant hues of Rajasthan.
                            It is a sanctuary of style, where every detail defines the art of Indian hospitality.
                        </p>
                        <p>
                            We are a destination for the discerning traveler, seeking not just a stay, but a journey into the past.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
