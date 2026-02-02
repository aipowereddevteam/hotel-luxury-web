'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-luxury-cream/80 backdrop-blur-xl shadow-sm'
                    : 'bg-transparent'
                }`}
        >
            <div className="container mx-auto">
                <div className="flex items-center justify-between py-6">
                    {/* Logo */}
                    <div className="flex items-center">
                        <h2
                            className={`font-serif text-2xl md:text-3xl tracking-wider transition-colors duration-500 ${isScrolled ? 'text-luxury-black' : 'text-white'
                                }`}
                        >
                            Luxury Haven
                        </h2>
                    </div>

                    {/* Hamburger Menu */}
                    <button
                        className="group flex flex-col gap-1.5 p-2"
                        aria-label="Menu"
                    >
                        <span
                            className={`h-0.5 w-7 transition-all duration-300 ${isScrolled ? 'bg-luxury-black' : 'bg-white'
                                }`}
                        />
                        <span
                            className={`h-0.5 w-7 transition-all duration-300 ${isScrolled ? 'bg-luxury-black' : 'bg-white'
                                }`}
                        />
                        <span
                            className={`h-0.5 w-5 ml-auto transition-all duration-300 ${isScrolled ? 'bg-luxury-black' : 'bg-white'
                                }`}
                        />
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
