'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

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
    return (
        <section className="min-h-screen bg-white py-32">
            <div className="container-wrapper">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-luxury-black mb-6 tracking-tight">
                        Curated Experiences
                    </h2>
                    <p className="font-sans text-lg text-luxury-black/70 max-w-2xl mx-auto">
                        Immerse yourself in authentic Indian traditions and create unforgettable memories
                    </p>
                </motion.div>

                {/* Experiences Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {experiences.map((experience, index) => (
                        <motion.div
                            key={experience.id}
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden cursor-pointer aspect-[4/3]"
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
                            <div className={`absolute inset-0 bg-gradient-to-br ${experience.color} opacity-70 group-hover:opacity-80 transition-opacity duration-500`}></div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-8 md:p-10 text-white">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                                    viewport={{ once: true }}
                                >
                                    <p className="text-sm uppercase tracking-widest mb-3 text-white/90">
                                        {experience.subtitle}
                                    </p>
                                    <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
                                        {experience.title}
                                    </h3>
                                    <p className="text-base md:text-lg text-white/90 leading-relaxed mb-6">
                                        {experience.description}
                                    </p>
                                    <motion.button
                                        whileHover={{ x: 10 }}
                                        className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-widest border-b-2 border-white pb-1"
                                    >
                                        Discover More
                                        <span>→</span>
                                    </motion.button>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
