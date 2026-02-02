'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const rooms = [
    {
        id: 1,
        name: 'Maharaja Heritage Suite',
        description: 'Regal splendor with handcrafted furnishings and Rajasthani aesthetics',
        features: ['650 sqft', 'King Bed', 'Private Courtyard', 'Palace View'],
        image: '/images/luxury_suite_room_1770007330696.png',
    },
    {
        id: 2,
        name: 'Mughal Garden Suite',
        description: 'Inspired by Mughal architecture with intricate jali work',
        features: ['500 sqft', 'Queen Bed', 'Garden Terrace', 'Fountain View'],
        image: '/images/luxury_suite_room_1770007330696.png',
    },
    {
        id: 3,
        name: 'Royal Lakefront Villa',
        description: 'Ultimate luxury with private plunge pool and lake vistas',
        features: ['900 sqft', 'King Bed', 'Private Pool', 'Lake View'],
        image: '/images/luxury_suite_room_1770007330696.png',
    },
];

export default function RoomsShowcase() {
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
                        Palatial Suites
                    </h2>
                    <p className="font-sans text-lg text-luxury-black/70 max-w-2xl mx-auto">
                        Each suite embodies India's regal heritage, blending traditional craftsmanship with modern luxury
                    </p>
                </motion.div>

                {/* Rooms Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {rooms.map((room, index) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-luxury-cream">
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                    className="w-full h-full"
                                >
                                    <Image
                                        src={room.image}
                                        alt={room.name}
                                        fill
                                        className="object-cover"
                                    />
                                </motion.div>

                                {/* Overlay on Hover */}
                                <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/20 transition-all duration-500"></div>
                            </div>

                            {/* Room Info */}
                            <div>
                                <h3 className="font-serif text-2xl md:text-3xl text-luxury-black mb-3 group-hover:text-luxury-gold transition-colors">
                                    {room.name}
                                </h3>
                                <p className="font-sans text-base text-luxury-black/70 mb-4 italic">
                                    {room.description}
                                </p>

                                {/* Features */}
                                <div className="flex flex-wrap gap-3 mb-4">
                                    {room.features.map((feature) => (
                                        <span
                                            key={feature}
                                            className="text-xs uppercase tracking-wider text-luxury-black/60 border border-luxury-black/20 px-3 py-1"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA */}
                                <motion.button
                                    whileHover={{ x: 5 }}
                                    className="font-sans text-sm uppercase tracking-widest text-luxury-gold flex items-center gap-2"
                                >
                                    View Details
                                    <span>→</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
