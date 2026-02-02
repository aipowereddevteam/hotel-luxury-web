'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const wellnessItems = [
    { title: 'Holistic Spa', description: 'Ancient therapies', image: '/images/luxury_pool_area_1770007328221.png' },
    { title: 'Morning Yoga', description: 'Sunrise sessions', image: '/images/luxury_pool_area_1770007328221.png' },
    { title: 'Fitness Center', description: 'State of the art', image: '/images/luxury_pool_area_1770007328221.png' },
    { title: 'Meditation', description: 'Mindful moments', image: '/images/luxury_pool_area_1770007328221.png' },
];

export default function WellnessSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const totalWidth = sliderRef.current?.scrollWidth;
            const windowWidth = window.innerWidth;
            const scrollDistance = totalWidth ? totalWidth - windowWidth : 0;

            if (scrollDistance > 0) {
                 gsap.to(sliderRef.current, {
                    x: -scrollDistance,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top top',
                        end: `+=${scrollDistance}`,
                        scrub: 1,
                        pin: true,
                    }
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="bg-primary overflow-hidden h-screen flex items-center relative">
            <div className="absolute top-12 left-6 md:left-24 z-10">
                <h2 className="font-serif text-4xl md:text-7xl text-luxury-black mb-2">Wellness</h2>
                 <p className="font-sans text-xs md:text-sm uppercase tracking-widest text-text-secondary">Rejuvenate your soul</p>
            </div>

            <div ref={sliderRef} className="flex gap-6 md:gap-12 pl-6 md:pl-24 pr-6 md:pr-24 items-center h-full pt-20">
                {wellnessItems.map((item, index) => (
                    <div key={index} className="flex-shrink-0 w-[85vw] md:w-[600px] h-[50vh] md:h-[60vh] relative group opacity-80 hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute inset-0 overflow-hidden">
                             <Image 
                                src={item.image} 
                                alt={item.title} 
                                fill 
                                className="object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                        </div>
                        <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white">
                            <h3 className="font-serif text-2xl md:text-4xl mb-2">{item.title}</h3>
                            <p className="font-sans text-xs md:text-sm uppercase tracking-widest opacity-80">{item.description}</p>
                        </div>
                    </div>
                ))}
                 {/* Empty space for scroll end */}
                 <div className="w-12 md:w-24 flex-shrink-0"></div>
            </div>
        </section>
    );
}
