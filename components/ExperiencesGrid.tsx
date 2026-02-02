'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: 1,
        title: 'Yoga & Ayurveda',
        subtitle: 'Ancient Wellness Traditions',
        description: 'Rejuvenate with traditional yoga sessions at sunrise, authentic Ayurvedic treatments, and meditation practices rooted in ancient Indian wisdom.',
        image: '/images/spa_wellness_area_1770007385103.png',
        color: 'from-orange-600/80 to-amber-900/90',
    },
    {
        id: 2,
        title: 'Heritage Walks',
        subtitle: 'Explore Local Culture',
        description: 'Discover nearby temples, bazaars, and artisan workshops. Immerse yourself in local traditions, crafts, and the vibrant culture of India.',
        image: '/images/infinity_pool_sunset_1770007368132.png',
        color: 'from-blue-500/80 to-indigo-700/90',
    },
    {
        id: 3,
        title: 'Royal Romance',
        subtitle: 'A Magical Indian Celebration',
        description: 'Celebrate love in true Maharaja style with traditional ceremonies, candlelit dinners in palace courtyards, and personalized royal experiences.',
        image: '/images/luxury_suite_room_1770007330696.png',
        color: 'from-rose-500/80 to-pink-700/90',
    },
    {
        id: 4,
        title: 'Culinary Masterclass',
        subtitle: 'Learn Indian Cooking',
        description: 'Journey through Indian spices with our master chefs. From market tours to hands-on cooking, discover the secrets of authentic regional recipes.',
        image: '/images/fine_dining_restaurant_1770007349486.png',
        color: 'from-green-600/80 to-emerald-800/90',
    },
];

export default function ExperiencesGrid() {
    const headerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(titleRef.current, 
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.5,
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 80%',
                    }
                }
            );
        }, headerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="bg-white py-32">
            <div className="container-wrapper">
                {/* Section Header */}
                <div ref={headerRef} className="text-center mb-24">
                     <h2 ref={titleRef} className="font-serif text-5xl md:text-7xl text-luxury-black mb-6">
                        Curated Experiences
                    </h2>
                     <p className="font-sans text-lg text-luxury-black/60 max-w-2xl mx-auto uppercase tracking-milky">
                        Moments that linger forever
                    </p>
                </div>

                {/* Experiences Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {experiences.map((experience, index) => (
                        <motion.div
                            key={experience.id}
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden cursor-pointer aspect-[4/3] rounded-sm"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <Image
                                    src={experience.image}
                                    alt={experience.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                                />
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-8 md:p-12 text-white">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                                    viewport={{ once: true }}
                                >
                                    <p className="text-xs uppercase tracking-[0.2em] mb-3 text-white/80">
                                        {experience.subtitle}
                                    </p>
                                    <h3 className="font-serif text-3xl md:text-5xl mb-6 italic">
                                        {experience.title}
                                    </h3>
                                    <div className="h-px w-0 group-hover:w-full bg-white transition-all duration-700 ease-out opacity-50"></div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
