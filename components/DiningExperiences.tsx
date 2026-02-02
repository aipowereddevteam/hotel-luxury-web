'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const diningOptions = [
    {
        id: 1,
        name: 'Rang Mahal',
        subtitle: 'Royal North Indian Cuisine',
        description: 'Authentic Mughlai and Rajasthani delicacies in a palatial setting',
        image: '/images/fine_dining_restaurant_1770007349486.png',
    },
    {
        id: 2,
        name: 'Spice Route',
        subtitle: 'Pan-Indian Flavors',
        description: 'A culinary journey through India\'s diverse regional cuisines',
        image: '/images/fine_dining_restaurant_1770007349486.png',
    },
    {
        id: 3,
        name: 'Sunset Lounge',
        subtitle: 'Cocktails & Tradition',
        description: 'Handcrafted cocktails with Indian botanicals and aromatic spices',
        image: '/images/fine_dining_restaurant_1770007349486.png',
    },
    {
        id: 4,
        name: 'Heritage Wine Cellar',
        subtitle: 'Curated Collection',
        description: 'Indian wines and international selections paired with local flavors',
        image: '/images/fine_dining_restaurant_1770007349486.png',
    },
    {
        id: 5,
        name: 'Morning Thali',
        subtitle: 'Traditional Breakfast',
        description: 'Start your day with regional breakfast specialties and fresh chai',
        image: '/images/fine_dining_restaurant_1770007349486.png',
    },
    {
        id: 6,
        name: 'Royal Terrace',
        subtitle: 'Private Dining',
        description: 'Exclusive rooftop venue for intimate celebrations under the stars',
        image: '/images/fine_dining_restaurant_1770007349486.png',
    },
];

export default function DiningExperiences() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax Text
            gsap.to(textRef.current, {
                yPercent: -50,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="bg-luxury-cream">
             {/* Header Section */}
             <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
                 <div className="absolute inset-x-0 bottom-0 top-1/4 bg-red-900/5"> {/* Abstract Bg Shape */}</div>
                 
                 <div ref={textRef} className="relative z-10 text-center">
                    <motion.h2 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="font-serif text-6xl md:text-[10rem] text-luxury-black/10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap select-none"
                    >
                        Gastronomy
                    </motion.h2>
                    
                    <div className="relative z-20 px-4">
                         <h3 className="font-serif text-4xl md:text-7xl text-luxury-black mb-4 md:mb-6">
                            Un Piano Nel Cielo
                         </h3>
                         <p className="font-sans text-sm md:text-lg text-luxury-black/60 max-w-xl mx-auto uppercase tracking-milky">
                            A culinary journey suspended between sky and sea
                         </p>
                    </div>
                 </div>
             </div>

            <div className="container-wrapper pb-32">
                {/* Dining Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {diningOptions.map((option, index) => (
                        <motion.div
                            key={option.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[3/4] mb-5 overflow-hidden">
                                <Image
                                    src={option.image}
                                    alt={option.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-luxury-black/20 to-transparent"></div>

                                {/* Text Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <motion.p
                                        initial={{ opacity: 0.7 }}
                                        whileHover={{ opacity: 1 }}
                                        className="text-sm uppercase tracking-widest mb-2 text-luxury-gold"
                                    >
                                        {option.subtitle}
                                    </motion.p>
                                    <h3 className="font-serif text-2xl md:text-3xl mb-3">
                                        {option.name}
                                    </h3>
                                    <p className="text-sm text-white/80 italic leading-relaxed">
                                        {option.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
