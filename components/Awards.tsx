'use client';

import { motion } from 'framer-motion';

const awards = [
    'Leading Hotels of the World',
    'Forbes Travel Guide',
    'Virtuoso Preferred',
    'Michelin Key 2025',
    'Tablet Hotels',
    'Amex Fine Hotels & Resorts'
];

export default function Awards() {
    return (
        <section className="bg-luxury-cream py-20 border-b border-text-secondary/10">
            <div className="container-wrapper">
                <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {awards.map((award, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                            className="font-serif text-xl md:text-2xl text-luxury-black italic text-center cursor-default"
                        >
                            {award}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
