'use client';

import { motion } from 'framer-motion';

const instagramPosts = [
    { id: 1, caption: 'Namaste from paradise', likes: '2.8K' },
    { id: 2, caption: 'Royal Indian mornings', likes: '3.5K' },
    { id: 3, caption: 'Heritage & luxury', likes: '2.9K' },
    { id: 4, caption: 'Incredible India moments', likes: '4.2K' },
    { id: 5, caption: 'Spice of life', likes: '3.1K' },
    { id: 6, caption: 'Sunset serenity', likes: '3.8K' },
    { id: 7, caption: 'Traditional elegance', likes: '2.6K' },
    { id: 8, caption: 'Palace dreams', likes: '3.4K' },
    { id: 9, caption: 'Where culture meets comfort', likes: '4.5K' },
];

export default function InstagramGallery() {
    return (
        <section className="min-h-screen bg-luxury-cream py-32">
            <div className="container-wrapper">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-widest mb-6 text-luxury-black uppercase">
                        Instagram
                    </h2>
                    <p className="font-sans text-2xl md:text-3xl text-luxury-gold tracking-widest mb-4">
                        @HERITAGEHAVEN
                    </p>
                    <p className="text-lg text-luxury-black/70">
                        Share your Indian luxury experience with us
                    </p>
                </motion.div>

                {/* Instagram Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
                    {instagramPosts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05, zIndex: 10 }}
                            className="group relative aspect-square bg-luxury-black/5 overflow-hidden cursor-pointer"
                        >
                            {/* Placeholder with gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${index % 3 === 0 ? 'from-blue-400/60 to-purple-600/80' :
                                index % 3 === 1 ? 'from-pink-400/60 to-orange-500/80' :
                                    'from-teal-400/60 to-blue-500/80'
                                }`}></div>

                            {/* Overlay on Hover */}
                            <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/40 transition-all duration-300 flex items-center justify-center">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileHover={{ opacity: 1, y: 0 }}
                                    className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    <p className="font-sans text-sm italic mb-2">{post.caption}</p>
                                    <p className="text-xs">❤️ {post.likes}</p>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="font-sans px-10 py-4 bg-luxury-black text-white uppercase tracking-widest text-sm hover:bg-luxury-gold transition-colors duration-300"
                    >
                        Follow @HeritageHaven
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
