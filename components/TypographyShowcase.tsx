'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TypographyShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animating vertical letters
            const letters = gsap.utils.toArray('.vertical-letter');
            
            gsap.fromTo(letters, 
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                        end: "top 40%",
                        scrub: 1
                    }
                }
            );

            // Animate horizontal text
            gsap.fromTo('.horizontal-text',
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    delay: 0.5,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%"
                    }
                }
            );
            
            // Animate bottom text
             gsap.fromTo('.bottom-text',
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                     duration: 1,
                    delay: 0.8,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 50%"
                    }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="min-h-screen bg-primary flex flex-col justify-center items-center py-24 relative overflow-hidden">
            <div className="container-wrapper w-full relative h-[60vh] flex items-center">
                {/* Vertical Text: L-O-O-K */}
                <div className="flex flex-col text-[12rem] md:text-[16rem] leading-[0.85] font-serif text-text-secondary/20 mix-blend-multiply absolute top-10 left-0 md:left-24 select-none">
                    <span className="vertical-letter block">L</span>
                    <span className="vertical-letter block">O</span>
                    <span className="vertical-letter block">O</span>
                    <span className="vertical-letter block">K</span>
                </div>

                {/* Right Content */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 text-right md:pr-24 z-10 mix-blend-multiply">
                   <h2 className="horizontal-text font-serif text-6xl md:text-8xl italic text-luxury-black mb-6">
                        BEYOND
                        <br />
                        LIMITS.
                   </h2>
                </div>
            </div>

             {/* Bottom Text */}
            <div className="text-center mt-20 z-10 bottom-text">
                <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-text-secondary">
                    Find True Perfection
                </p>
                <div className="w-px h-16 bg-luxury-gold mx-auto mt-8 opacity-50"></div>
            </div>
        </section>
    );
}
